"use client"

import type { ReactNode } from "react"
import { PreviewClose } from "@/components/preview/PreviewClose"

type ClearPreviewProps = {
  close: () => void
  wide?: boolean
  children: ReactNode
}

export function ClearPreview({ close, wide = false, children }: ClearPreviewProps) {
  return (
    <div className="xmb-clear">
      <div className="xmb-clear-rule is-top" onClick={close} />
      <div className="xmb-clear-rule is-bottom" onClick={close} />
      <div className="xmb-clear-close">
        <PreviewClose close={close} />
      </div>

      <div className="xmb-clear-body">
        <div className={`xmb-clear-column ${wide ? "is-wide" : ""}`}>{children}</div>
      </div>
    </div>
  )
}
