"use client"

import type { ReactNode } from "react"
import { PreviewClose } from "@/components/preview/PreviewClose"

type PromptShellProps = {
  close: () => void
  children: ReactNode
}

export function PromptShell({ close, children }: PromptShellProps) {
  return (
    <div className="xmb-veil" onClick={close}>
      <div className="xmb-clear-close">
        <PreviewClose close={close} />
      </div>
      <div className="xmb-veil-center">
        <div className="xmb-card" onClick={(event) => event.stopPropagation()}>
          {children}
        </div>
      </div>
    </div>
  )
}
