import { Check, Monitor } from "lucide-react"

export function SettingsSessionDetails() {
  return (
    <ul className="grid gap-4 py-6 text-xs">
      <li className="flex items-center gap-2">
        <Monitor className="size-4 text-primary" aria-hidden="true" />
        브라우저 데모 워크스페이스
      </li>
      <li className="flex items-center gap-2">
        <Check className="size-4 text-emerald-300" aria-hidden="true" />
        저장 후 메뉴와 경로에 바로 반영
      </li>
    </ul>
  )
}
