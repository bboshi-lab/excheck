type SettingsFieldHintProps = {
  id: string
  text: string
  error?: string | null
}

export function SettingsFieldHint({ id, text, error }: SettingsFieldHintProps) {
  return (
    <p
      id={id}
      role={error ? "alert" : undefined}
      className={`text-xs leading-6 ${error ? "text-destructive" : "text-muted-foreground"}`}
    >
      {error || text}
    </p>
  )
}
