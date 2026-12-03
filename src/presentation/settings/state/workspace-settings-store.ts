import { create } from "zustand"

export type WorkspaceProfile = {
  name: string
  description: string
}

export const defaultWorkspaceProfile: WorkspaceProfile = {
  name: "프로젝트 아틀라스",
  description: "개인 워크스페이스",
}

type WorkspaceSettingsState = {
  profile: WorkspaceProfile
  saveProfile: (profile: WorkspaceProfile) => void
}

export const useWorkspaceSettings = create<WorkspaceSettingsState>((set) => ({
  profile: defaultWorkspaceProfile,
  saveProfile: (profile) => set({ profile }),
}))
