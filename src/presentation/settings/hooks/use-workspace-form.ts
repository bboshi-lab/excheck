import { useRef, useState, type FormEvent } from "react"
import { useWorkspaceSettings } from "@presentation/settings/state/workspace-settings-store"

export function useWorkspaceForm() {
  const profile = useWorkspaceSettings((state) => state.profile)
  const saveProfile = useWorkspaceSettings((state) => state.saveProfile)
  const nameInput = useRef<HTMLInputElement>(null)
  const [name, setName] = useState(profile.name)
  const [description, setDescription] = useState(profile.description)
  const [error, setError] = useState<string | null>(null)
  const [message, setMessage] = useState("")
  const dirty = name !== profile.name || description !== profile.description

  const changeName = (value: string) => {
    setName(value)
    setError(null)
    setMessage("")
  }

  const changeDescription = (value: string) => {
    setDescription(value)
    setMessage("")
  }

  const reset = () => {
    setName(profile.name)
    setDescription(profile.description)
    setError(null)
    setMessage("")
  }

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextName = name.trim()
    const nextDescription = description.trim()

    if (nextName.length < 2 || nextName.length > 40) {
      setError("이름은 양끝 공백을 제외하고 2~40자로 입력해 주세요.")
      nameInput.current?.focus()
      return
    }

    saveProfile({ name: nextName, description: nextDescription })
    setName(nextName)
    setDescription(nextDescription)
    setError(null)
    setMessage("변경 사항을 저장했습니다.")
  }

  return { name, description, nameInput, error, message, dirty, changeName, changeDescription, reset, submit }
}
