type SettingsSaveStatusProps = {
  message: string
}

export function SettingsSaveStatus({ message }: SettingsSaveStatusProps) {
  return (
    <p role="status" className="min-h-6 text-xs leading-6 text-emerald-300">
      {message}
    </p>
  )
}
