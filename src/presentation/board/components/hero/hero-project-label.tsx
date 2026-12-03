import { useWorkspaceSettings } from "@presentation/settings/state/workspace-settings-store"

export function HeroProjectLabel() {
  const name = useWorkspaceSettings((state) => state.profile.name)

  return <span className="wrap-anywhere text-[10px] tracking-[0.15em] text-muted-foreground">{name} / v1.0</span>
}
