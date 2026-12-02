import { Save } from "lucide-react"
import { Button } from "@ui/button"

type SettingsFormActionsProps = {
  dirty: boolean
  onReset: () => void
}

export function SettingsFormActions({ dirty, onReset }: SettingsFormActionsProps) {
  return (
    <div className="flex flex-wrap justify-end gap-2 border-t border-border pt-6">
      <Button type="button" variant="ghost" disabled={!dirty} onClick={onReset}>
        변경 취소
      </Button>
      <Button type="submit" disabled={!dirty}>
        <Save aria-hidden="true" />
        변경 사항 저장
      </Button>
    </div>
  )
}
