import type { FormEventHandler, ReactNode } from "react"

type SettingsFormLayoutProps = {
  children: ReactNode
  onSubmit: FormEventHandler<HTMLFormElement>
}

export function SettingsFormLayout({ children, onSubmit }: SettingsFormLayoutProps) {
  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-6">
      {children}
    </form>
  )
}
