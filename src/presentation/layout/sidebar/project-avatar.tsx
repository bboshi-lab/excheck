import { useWorkspaceSettings } from "@presentation/settings/state/workspace-settings-store"

export function ProjectAvatar() {
  const name = useWorkspaceSettings((state) => state.profile.name)

  return (
    <span
      aria-hidden="true"
      className="grid size-9 shrink-0 place-items-center rounded-lg bg-linear-to-br from-violet-400/25 to-cyan-400/10 font-semibold text-violet-200"
    >
      {Array.from(name)[0]}
    </span>
  )
}
