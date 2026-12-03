import { cleanup } from "@testing-library/react"
import { setupServer } from "msw/node"
import { afterAll, afterEach, beforeAll, vi } from "vitest"
import { handlers, resetMockBoard } from "@mocks/handlers"
import { useBoardFilter } from "@presentation/board/state/filter-store"
import { defaultWorkspaceProfile, useWorkspaceSettings } from "@presentation/settings/state/workspace-settings-store"
import "@testing-library/jest-dom/vitest"

export const server = setupServer(...handlers)

// jsdom에 없는 브라우저 API만 보완하고 실제 사용자 흐름은 mock하지 않는다.
vi.stubGlobal(
  "matchMedia",
  vi.fn((query: string) => ({
    matches: query === "(prefers-reduced-motion: reduce)",
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
)

vi.stubGlobal(
  "ResizeObserver",
  class {
    observe() {}
    unobserve() {}
    disconnect() {}
  },
)

HTMLElement.prototype.scrollIntoView = vi.fn()
HTMLElement.prototype.hasPointerCapture = () => false
HTMLElement.prototype.setPointerCapture = vi.fn()
HTMLElement.prototype.releasePointerCapture = vi.fn()

beforeAll(() => server.listen({ onUnhandledFrame: "error" }))

afterEach(async () => {
  cleanup()
  useBoardFilter.setState({ category: "all" })
  useWorkspaceSettings.setState({ profile: defaultWorkspaceProfile })
  server.resetHandlers()
  await resetMockBoard()
})

afterAll(() => server.close())
