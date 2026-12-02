import { Brand } from "@presentation/layout/brand"
import { useWorkspaceSettings } from "@presentation/settings/state/workspace-settings-store"
import { SheetHeader, SheetTitle, SheetDescription } from "@ui/sheet"

export function MobileMenuHeader() {
  const name = useWorkspaceSettings((state) => state.profile.name)

  return (
    <SheetHeader className="px-5 pb-6 pt-12">
      <SheetTitle>
        <Brand />
      </SheetTitle>
      <SheetDescription className="wrap-anywhere">{name}의 출시 준비 공간</SheetDescription>
    </SheetHeader>
  )
}
