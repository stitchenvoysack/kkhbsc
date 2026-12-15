// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { createFileRoute, Outlet } from "@tanstack/react-router"

export const Route = createFileRoute("/_layout/settings")({
  component: SettingsLayout,
})

function SettingsLayout() {
  return <Outlet />
}
