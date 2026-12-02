import { useWorkspaceSettings } from "@presentation/settings/state/workspace-settings-store"

export function WorkspaceSummaryDescription() {
  const description = useWorkspaceSettings((state) => state.profile.description)

  return (
    <p className="wrap-anywhere text-xs leading-6 text-muted-foreground">
      {description || "소개를 추가해 워크스페이스를 설명해 주세요."}
    </p>
  )
}
