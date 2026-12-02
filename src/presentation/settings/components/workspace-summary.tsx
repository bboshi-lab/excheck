import { ProjectAvatar } from "@presentation/layout/sidebar/project-avatar"
import { WorkspaceSummaryDescription } from "@presentation/settings/components/workspace-summary-description"
import { WorkspaceSummaryLayout } from "@presentation/settings/components/workspace-summary-layout"
import { WorkspaceSummaryTitle } from "@presentation/settings/components/workspace-summary-title"

export function WorkspaceSummary() {
  return (
    <WorkspaceSummaryLayout>
      <ProjectAvatar />
      <WorkspaceSummaryTitle />
      <WorkspaceSummaryDescription />
    </WorkspaceSummaryLayout>
  )
}
