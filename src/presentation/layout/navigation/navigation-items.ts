import { Activity, LayoutDashboard, ListChecks, Settings2 } from "lucide-react"

export const navigationItems = [
  { path: "/", label: "대시보드", icon: LayoutDashboard, index: "01" },
  { path: "/checks", label: "출시 체크리스트", icon: ListChecks, index: "02" },
  { path: "/activity", label: "활동 타임라인", icon: Activity, index: "03" },
  { path: "/settings", label: "환경설정", icon: Settings2, index: "04" },
] as const
