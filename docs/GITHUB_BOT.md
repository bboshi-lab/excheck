# GitHub App 작업 신원

GitHub App으로 PR·이슈·댓글·리뷰 답변을 작성하고, 사용자는 개인 계정으로 리뷰한다. 작업 브랜치 push는 기존 Codex GitHub 연결을 사용한다. 커밋 작성자는 App의 실제 봇 ID를 확인한 뒤 저장소별로 설정한다.

## 최초 설치

사용자가 생성·설치한 `bboshi-lab-agent`를 사용한다. 저장소 Actions 설정에는 Variable `CODEX_APP_ID`와 Secret `CODEX_APP_PRIVATE_KEY`가 필요하다. App의 저장소 권한은 Contents 읽기, Pull requests 쓰기, Issues 쓰기이며 Metadata 읽기는 기본으로 포함된다.

설치용 PR은 기존 연결의 사용자 명의로 생성한다. 사용자가 변경과 CI를 확인하고 직접 병합한다. 이후 기본 브랜치에 등록된 `GitHub App bot` 워크플로를 실행한다.

```sh
gh workflow run github-bot.yml --ref main -f operation=verify
```

실행 결과의 `GitHub App 작업 결과`에서 실제 봇 login과 email을 확인한다. 이 실행은 App 토큰 발급과 봇 계정 조회를 확인한다. PR 작성 권한의 실제 동작은 다음 작업 브랜치에서 PR을 생성해 검증한다. 설정 조회 권한 부족으로 Variables·Secrets 목록을 읽지 못해도 이미 등록한 값을 다시 만들 필요는 없다. 실행 실패 메시지를 기준으로 필요한 설정을 확인한다.

## 커밋과 PR 작성

인증 확인 결과의 login·email을 해당 체크아웃에 적용한다. 다음 명령의 값은 실행 결과로 바꾼다.

```sh
git config --local user.name '확인한-app-slug[bot]'
git config --local user.email '확인한-id+확인한-app-slug[bot]@users.noreply.github.com'
```

그 뒤 승인된 작업 브랜치에서 의미별로 커밋하고 기존 연결로 push한다. PR 본문은 UTF-8 파일에 작성하고 파일 입력을 사용한다.

```sh
gh workflow run github-bot.yml --ref main \
  -f operation=pull-request \
  -f head=chore/example-change \
  -f title='chore: 작업 목적을 한국어로 작성' \
  -F body=@/tmp/pr-body.md
```

PR 대상은 저장소 기본 브랜치다. 같은 작업 브랜치의 열린 봇 PR이 있으면 제목과 본문을 갱신한다. 다른 작성자의 PR이 있으면 충돌을 보고한다. 실행 요약의 URL과 실제 PR 작성자를 확인하고, PR에서 생성된 CI가 끝날 때까지 확인한다. 사용자는 개인 계정으로 승인한다.

커밋 이름·이메일은 Git 메타데이터이며, PR·댓글 작성자는 App 토큰으로 인증한 신원이다. 기존 커밋 이력은 유지하고 새 커밋부터 적용한다.

## 이슈·댓글·리뷰 답변

본문은 각 작업에 맞게 `/tmp/bot-body.md`에 작성한다.

```sh
# 이슈 작성
gh workflow run github-bot.yml --ref main \
  -f operation=issue -f title='작업 목적' -F body=@/tmp/bot-body.md

# 이슈 또는 PR의 일반 댓글
gh workflow run github-bot.yml --ref main \
  -f operation=comment -f number=12 -F body=@/tmp/bot-body.md

# PR의 코드 리뷰 댓글에 답변
gh workflow run github-bot.yml --ref main \
  -f operation=review-reply -f number=12 -f comment_id=123456 \
  -F body=@/tmp/bot-body.md
```

리뷰 댓글 ID는 `gh api repos/{owner}/{repo}/pulls/12/comments --jq '.[] | {id, body, html_url}'`로 확인한다. `number`에는 PR 번호, `comment_id`에는 해당 PR의 최상위 리뷰 댓글 ID를 넣는다. GitHub가 중첩 답변에 대한 답변을 허용하지 않으므로 기존 스레드의 최상위 댓글을 지정한다.

PR 생성은 기존 열린 봇 PR을 재사용한다. 이슈·댓글·리뷰 답변은 실행할 때마다 새 항목을 작성한다. 응답 유실이나 재실행 시에는 실제 GitHub 결과를 확인해 중복 작성을 피한다. 작업 실패는 Actions에 실패로 남으며 일반 사용자 인증으로 자동 전환하지 않는다.

## 실행 경계와 다른 저장소에서 사용하기

워크플로는 기본 브랜치의 수동 실행에서 해당 커밋의 처리 코드를 읽는다. 요청한 작업 브랜치 코드는 실행하지 않는다. 제목·본문·브랜치 입력은 환경 변수와 API 데이터로 전달한다. Action은 확인한 커밋 SHA에 고정하며, App 토큰은 현재 저장소와 선언된 세 권한으로 제한하고 작업 종료 시 폐기한다.

봇 작업에는 승인 리뷰 제출·병합·push 단계가 없다. 병합은 기존 사용자 승인·최신 필수 CI 확인 절차를 따른다. 이 워크플로·처리 코드 설치 PR은 CI 설정 변경으로 전체 검사를 수행하고, main 병합 시 기존 Pages 배포 흐름이 실행된다.

다른 저장소에서도 같은 App을 사용할 수 있다. App 설치 범위에 저장소를 추가하고, 해당 저장소에서 두 설정을 사용할 수 있게 등록한 뒤 워크플로와 처리 코드를 적용한다. 저장소 이름과 기본 브랜치는 실행 이벤트에서 가져온다. 기본 브랜치 이름이 다르면 명령의 `--ref`를 맞춘다.
