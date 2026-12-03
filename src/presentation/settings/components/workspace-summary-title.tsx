import { useWorkspaceSettings } from "@presentation/settings/state/workspace-settings-store"

export function WorkspaceSummaryTitle() {
  const profile = useWorkspaceSettings((state) => state.profile)

  return <h3 className="wrap-anywhere text-lg font-semibold tracking-tight">{profile.name}</h3>
}
