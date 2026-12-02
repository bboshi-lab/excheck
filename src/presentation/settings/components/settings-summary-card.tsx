import { SettingsSessionDetails } from "@presentation/settings/components/settings-session-details"
import { SettingsSessionNote } from "@presentation/settings/components/settings-session-note"
import { WorkspaceSummary } from "@presentation/settings/components/workspace-summary"
import { Card, CardContent, CardHeader, CardTitle } from "@ui/card"

export function SettingsSummaryCard() {
  return (
    <Card className="min-w-0 border-primary/15 bg-linear-to-br from-primary/8 via-card to-card">
      <CardHeader>
        <CardTitle role="heading" aria-level={2} className="text-sm font-medium text-muted-foreground">
          현재 워크스페이스
        </CardTitle>
      </CardHeader>
      <CardContent>
        <WorkspaceSummary />
        <SettingsSessionDetails />
        <SettingsSessionNote />
      </CardContent>
    </Card>
  )
}
