import { useWorkspaceSettings } from "@presentation/settings/state/workspace-settings-store"

export function ProjectVersionBadge() {
  const name = useWorkspaceSettings((state) => state.profile.name)

  return (
    <span className="hidden max-w-60 shrink-0 truncate rounded-lg border border-white/8 bg-white/2 px-3 py-2 text-[10px] text-slate-400 xl:block">
      {name} <span className="ml-2 text-violet-300">v1.0</span>
    </span>
  )
}
