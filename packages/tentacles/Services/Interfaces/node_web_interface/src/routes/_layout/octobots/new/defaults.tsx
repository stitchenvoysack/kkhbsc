// free signals: https://194-242-56-10.sslip.io/m/gh
import { createFileRoute } from "@tanstack/react-router"

export const Route = createFileRoute("/_layout/octobots/new/defaults")({
  component: RouteComponent,
})

function RouteComponent() {
  return <div />
}
