import assert from "node:assert/strict"
import { test } from "node:test"
import { runBotOperation } from "./github-bot.mjs"

function fixture() {
  const calls = []
  const respond = (name, data) => async (parameters) => {
    calls.push({ name, parameters })

    return { data }
  }
  const github = {
    rest: {
      users: { getByUsername: respond("identity", { id: 42, login: "example-agent[bot]", type: "Bot" }) },
      repos: { getBranch: respond("branch", { name: "chore/bot-check" }) },
      pulls: {
        list: "pulls.list",
        create: respond("create-pr", { number: 12, html_url: "https://github.com/example/project/pull/12" }),
        update: respond("update-pr", { number: 12, html_url: "https://github.com/example/project/pull/12" }),
        createReplyForReviewComment: respond("reply", {
          html_url: "https://github.com/example/project/pull/12#discussion",
        }),
      },
      issues: {
        create: respond("issue", { number: 13, html_url: "https://github.com/example/project/issues/13" }),
        createComment: respond("comment", { html_url: "https://github.com/example/project/issues/13#issuecomment" }),
      },
    },
    paginate: async (method, parameters) => {
      calls.push({ name: method, parameters })

      return []
    },
  }
  const options = {
    github,
    context: {
      eventName: "workflow_dispatch",
      ref: "refs/heads/main",
      repo: { owner: "example", repo: "project" },
      payload: { repository: { default_branch: "main", full_name: "example/project" } },
    },
    appSlug: "example-agent",
    operation: "verify",
    inputs: {},
  }

  return { options, calls }
}

test("인증 확인은 봇 작성자 정보를 반환하며 쓰기 API를 호출하지 않는다", async () => {
  const { options, calls } = fixture()

  assert.deepEqual(await runBotOperation(options), {
    login: "example-agent[bot]",
    email: "42+example-agent[bot]@users.noreply.github.com",
  })
  assert.deepEqual(
    calls.map((call) => call.name),
    ["identity"],
  )
})

test("다른 저장소에서도 해당 기본 브랜치와 저장소를 사용한다", async () => {
  const { options, calls } = fixture()
  options.operation = "pull-request"
  options.context.ref = "refs/heads/trunk"
  options.context.payload.repository.default_branch = "trunk"
  options.inputs = { head: "chore/bot-check", title: "봇 PR", body: "검증 결과\n두 번째 줄" }

  const result = await runBotOperation(options)

  assert.equal(result.number, 12)
  assert.deepEqual(calls.at(-1), {
    name: "create-pr",
    parameters: {
      owner: "example",
      repo: "project",
      head: "chore/bot-check",
      base: "trunk",
      title: "봇 PR",
      body: "검증 결과\n두 번째 줄",
    },
  })
})

test("같은 브랜치의 봇 PR은 재생성 대신 갱신한다", async () => {
  const { options, calls } = fixture()
  options.operation = "pull-request"
  options.inputs = { head: "chore/bot-check", title: "수정한 제목", body: "수정한 본문" }
  options.github.paginate = async () => [
    {
      number: 12,
      user: { login: "example-agent[bot]" },
      head: { ref: "chore/bot-check", repo: { full_name: "example/project" } },
    },
  ]

  await runBotOperation(options)

  assert.equal(calls.at(-1).name, "update-pr")
  assert.equal(calls.at(-1).parameters.pull_number, 12)
})

test("다른 작성자의 기존 PR은 갱신하지 않는다", async () => {
  const { options, calls } = fixture()
  options.operation = "pull-request"
  options.inputs = { head: "chore/bot-check", title: "제목", body: "본문" }
  options.github.paginate = async () => [
    {
      number: 12,
      user: { login: "human-reviewer" },
      head: { ref: "chore/bot-check", repo: { full_name: "example/project" } },
    },
  ]

  await assert.rejects(runBotOperation(options), /다른 작성자/)
  assert.deepEqual(
    calls.map((call) => call.name),
    ["identity", "branch"],
  )
})

test("이슈와 댓글의 따옴표·명령 문자열·개행을 본문 데이터로 전달한다", async () => {
  const body = '첫 줄\n${{ secrets.EXAMPLE }}\n`명령` $(echo example) "인용"'

  for (const operation of ["issue", "comment", "review-reply"]) {
    const { options, calls } = fixture()
    options.operation = operation
    options.inputs = { title: "제목", body, number: "12", commentId: "45" }

    await runBotOperation(options)

    assert.equal(calls.at(-1).parameters.body, body)
    assert.equal(calls.at(-1).parameters.owner, "example")
    assert.equal(calls.at(-1).parameters.repo, "project")
  }
})

test("리뷰 답변은 지정한 PR의 리뷰 댓글에 연결한다", async () => {
  const { options, calls } = fixture()
  options.operation = "review-reply"
  options.inputs = { body: "수정하고 검증했습니다.", number: "12", commentId: "45" }

  await runBotOperation(options)

  assert.deepEqual(calls.at(-1).parameters, {
    owner: "example",
    repo: "project",
    pull_number: 12,
    comment_id: 45,
    body: "수정하고 검증했습니다.",
  })
})

test("수동 실행·기본 브랜치·봇 신원을 확인하기 전에는 쓰기를 허용하지 않는다", async () => {
  for (const change of [
    (options) => {
      options.context.eventName = "pull_request"
    },
    (options) => {
      options.context.ref = "refs/heads/chore/untrusted"
    },
    (options) => {
      options.operation = "approve"
    },
    (options) => {
      options.appSlug = ""
    },
    (options) => {
      options.github.rest.users.getByUsername = async () => ({ data: { id: 42, login: "human", type: "User" } })
    },
  ]) {
    const { options, calls } = fixture()
    change(options)

    await assert.rejects(runBotOperation(options))
    assert.ok(calls.every((call) => call.name === "identity"))
  }
})

test("잘못된 브랜치·번호·빈 본문은 쓰기 전에 거절한다", async () => {
  for (const inputs of [
    { operation: "pull-request", head: "main", title: "제목", body: "본문" },
    { operation: "pull-request", head: "outside:branch", title: "제목", body: "본문" },
    { operation: "pull-request", head: "refs/heads/topic", title: "제목", body: "본문" },
    { operation: "issue", title: "  ", body: "본문" },
    { operation: "comment", number: "12; echo example", body: "본문" },
    { operation: "comment", number: "9007199254740992", body: "본문" },
    { operation: "comment", number: "12", body: "  " },
    { operation: "review-reply", number: "12", commentId: "0", body: "본문" },
  ]) {
    const { options, calls } = fixture()
    options.operation = inputs.operation
    options.inputs = inputs

    await assert.rejects(runBotOperation(options))
    assert.ok(calls.every((call) => call.name === "identity"))
  }
})
