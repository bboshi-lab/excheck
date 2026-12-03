import { SlidersHorizontal } from "lucide-react"
import { CardDescription, CardHeader, CardTitle } from "@ui/card"

export function WorkspaceProfileHeader() {
  return (
    <CardHeader className="gap-3 border-b border-border pb-6">
      <SlidersHorizontal className="mb-2 size-5 text-primary" aria-hidden="true" />
      <CardTitle role="heading" aria-level={2}>
        워크스페이스 프로필
      </CardTitle>
      <CardDescription className="text-xs leading-6">팀이 알아보기 쉬운 이름과 소개를 설정하세요.</CardDescription>
    </CardHeader>
  )
}
