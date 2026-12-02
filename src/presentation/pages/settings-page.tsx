import { SettingsLayout } from "@presentation/settings/components/settings-layout"
import { SettingsSummaryCard } from "@presentation/settings/components/settings-summary-card"
import { WorkspaceProfileCard } from "@presentation/settings/components/workspace-profile-card"

export function SettingsPage() {
  return (
    <SettingsLayout>
      <WorkspaceProfileCard />
      <SettingsSummaryCard />
    </SettingsLayout>
  )
}
