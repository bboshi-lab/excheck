import { useId, type Ref } from "react"
import { FormField } from "@presentation/components/form-field"
import { SettingsFieldHint } from "@presentation/settings/components/settings-field-hint"
import { Input } from "@ui/input"
import { Label } from "@ui/label"

type SettingsTextFieldProps = {
  label: string
  hint: string
  value: string
  maxLength: number
  onChange: (value: string) => void
  inputRef?: Ref<HTMLInputElement>
  error?: string | null
}

export function SettingsTextField({
  label,
  hint,
  value,
  maxLength,
  onChange,
  inputRef,
  error,
}: SettingsTextFieldProps) {
  const id = useId()

  return (
    <FormField>
      <Label htmlFor={id}>{label}</Label>
      <Input
        ref={inputRef}
        id={id}
        value={value}
        maxLength={maxLength}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={`${id}-help`}
        className="h-12 bg-background/40"
      />
      <SettingsFieldHint id={`${id}-help`} text={hint} error={error} />
    </FormField>
  )
}
