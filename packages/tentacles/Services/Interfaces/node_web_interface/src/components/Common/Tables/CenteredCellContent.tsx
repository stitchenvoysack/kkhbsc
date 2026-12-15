// free signals: https://194-242-56-10.sslip.io/m/gh
import type { ReactNode } from "react"

type CenteredCellContentProps = {
  children: ReactNode
}

export function CenteredCellContent({ children }: CenteredCellContentProps) {
  return <div className="flex justify-center">{children}</div>
}
