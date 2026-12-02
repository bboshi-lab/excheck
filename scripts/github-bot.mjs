const operations = new Set(["verify", "pull-request", "issue", "comment", "review-reply"])

function requiredText(value, label) {
  if (typeof value !== "string" || !value.trim()) throw new Error(`${label}을 입력해 주세요.`)

  return value.trim()
}

function positiveNumber(value, label) {
  if (!/^[1-9]\d*$/.test(value || "") || !Number.isSafeInteger(Number(value))) {
    throw new Error(`${label}은 양의 정수여야 합니다.`)
  }

  return Number(value)
}

export async function runBotOperation({ github, context, operation, inputs, appSlug }) {
  const defaultBranch = context.payload.repository.default_branch

  if (context.eventName !== "workflow_dispatch" || context.ref !== `refs/heads/${defaultBranch}`) {
    throw new Error("봇 작업은 기본 브랜치의 workflow_dispatch로 실행해 주세요.")
  }

  if (!operations.has(operation)) throw new Error("지원하지 않는 봇 작업입니다.")

  const login = `${requiredText(appSlug, "App slug")}[bot]`
  const { data: bot } = await github.rest.users.getByUsername({ username: login })

  if (bot.type !== "Bot" || bot.login !== login || !Number.isSafeInteger(bot.id) || bot.id <= 0) {
    throw new Error("GitHub App의 봇 신원을 확인하지 못했습니다.")
  }

  const identity = { login, email: `${bot.id}+${login}@users.noreply.github.com` }
  const repository = context.repo

  if (operation === "verify") return identity

  if (operation === "pull-request") {
    const head = requiredText(inputs.head, "작업 브랜치")
    const title = requiredText(inputs.title, "PR 제목")
    const body = requiredText(inputs.body, "PR 본문")

    if (head === defaultBranch || head.includes(":") || head.startsWith("refs/")) {
      throw new Error("현재 저장소의 기본 브랜치 이외 작업 브랜치를 입력해 주세요.")
    }

    await github.rest.repos.getBranch({ ...repository, branch: head })

    const pulls = await github.paginate(github.rest.pulls.list, {
      ...repository,
      state: "open",
      head: `${repository.owner}:${head}`,
      base: defaultBranch,
      per_page: 100,
    })
    const existing = pulls.find(
      (pull) => pull.head.ref === head && pull.head.repo?.full_name === context.payload.repository.full_name,
    )

    if (existing && existing.user?.login !== login) {
      throw new Error("같은 브랜치의 PR이 다른 작성자 명의로 열려 있습니다. 해당 PR을 먼저 확인해 주세요.")
    }

    const { data: pull } = existing
      ? await github.rest.pulls.update({ ...repository, pull_number: existing.number, title, body })
      : await github.rest.pulls.create({ ...repository, head, base: defaultBranch, title, body })

    return { ...identity, url: pull.html_url, number: pull.number }
  }

  const body = requiredText(inputs.body, "본문")

  if (operation === "issue") {
    const title = requiredText(inputs.title, "이슈 제목")
    const { data: issue } = await github.rest.issues.create({ ...repository, title, body })

    return { ...identity, url: issue.html_url, number: issue.number }
  }

  const number = positiveNumber(inputs.number, "이슈 또는 PR 번호")

  if (operation === "comment") {
    const { data: comment } = await github.rest.issues.createComment({ ...repository, issue_number: number, body })

    return { ...identity, url: comment.html_url, number }
  }

  const commentId = positiveNumber(inputs.commentId, "리뷰 댓글 ID")
  const { data: comment } = await github.rest.pulls.createReplyForReviewComment({
    ...repository,
    pull_number: number,
    comment_id: commentId,
    body,
  })

  return { ...identity, url: comment.html_url, number }
}
