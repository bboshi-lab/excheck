import { SettingsFormActions } from "@presentation/settings/components/settings-form-actions"
import { SettingsFormLayout } from "@presentation/settings/components/settings-form-layout"
import { SettingsSaveStatus } from "@presentation/settings/components/settings-save-status"
import { SettingsTextField } from "@presentation/settings/components/settings-text-field"
import { useWorkspaceForm } from "@presentation/settings/hooks/use-workspace-form"

export function WorkspaceProfileForm() {
  const form = useWorkspaceForm()

  return (
    <SettingsFormLayout onSubmit={form.submit}>
      <SettingsTextField
        label="워크스페이스 이름"
        hint="사이드바와 상단 경로에 표시됩니다. 2~40자로 입력해 주세요."
        value={form.name}
        maxLength={40}
        onChange={form.changeName}
        inputRef={form.nameInput}
        error={form.error}
      />
      <SettingsTextField
        label="프로젝트 소개"
        hint="어떤 일을 함께하는 공간인지 짧게 소개해 주세요. 최대 80자."
        value={form.description}
        maxLength={80}
        onChange={form.changeDescription}
      />
      <SettingsFormActions dirty={form.dirty} onReset={form.reset} />
      <SettingsSaveStatus message={form.message} />
    </SettingsFormLayout>
  )
}
