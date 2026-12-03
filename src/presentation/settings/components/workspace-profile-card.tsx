import { WorkspaceProfileForm } from "@presentation/settings/components/workspace-profile-form"
import { WorkspaceProfileHeader } from "@presentation/settings/components/workspace-profile-header"
import { Card, CardContent } from "@ui/card"

export function WorkspaceProfileCard() {
  return (
    <Card className="min-w-0 overflow-hidden border-white/7 bg-card/85">
      <WorkspaceProfileHeader />
      <CardContent>
        <WorkspaceProfileForm />
      </CardContent>
    </Card>
  )
}
