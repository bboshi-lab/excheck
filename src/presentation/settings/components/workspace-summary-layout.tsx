import type { ReactNode } from "react"

type WorkspaceSummaryLayoutProps = {
  children: ReactNode
}

export function WorkspaceSummaryLayout({ children }: WorkspaceSummaryLayoutProps) {
  return <div className="grid justify-items-start gap-3 border-b border-primary/15 pb-6">{children}</div>
}
