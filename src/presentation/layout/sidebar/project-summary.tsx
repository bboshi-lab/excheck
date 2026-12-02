import { useWorkspaceSettings } from "@presentation/settings/state/workspace-settings-store"

export function ProjectSummary() {
  const profile = useWorkspaceSettings((state) => state.profile)

  return (
    <div className="min-w-0">
      <p className="wrap-anywhere text-xs font-medium">{profile.name}</p>
      <p className="mt-1 wrap-anywhere text-[10px] text-muted-foreground">{profile.description}</p>
    </div>
  )
}
