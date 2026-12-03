import { RotateCcw } from "lucide-react"

export function SettingsSessionNote() {
  return (
    <p className="flex items-start gap-2 text-xs leading-6 text-muted-foreground">
      <RotateCcw className="mt-1 size-3.5 shrink-0" aria-hidden="true" />
      설정은 현재 탭에서만 유지되며, 새로고침하면 초기화됩니다.
    </p>
  )
}
