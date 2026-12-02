import { ChevronRight } from "lucide-react"
import { useWorkspaceSettings } from "@presentation/settings/state/workspace-settings-store"

export function WorkspaceBreadcrumb() {
  const name = useWorkspaceSettings((state) => state.profile.name)

  return (
    <div className="hidden items-center gap-2 text-[11px] text-muted-foreground lg:flex">
      <span>워크스페이스</span>
      <ChevronRight className="size-3" />
      <span className="max-w-72 truncate text-slate-300">{name}</span>
    </div>
  )
}
