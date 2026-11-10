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
    <div className="absolute inset-0 bg-transparent text-white">
      <div className="absolute top-6 right-6 z-10">
        <PreviewClose close={close} />
      </div>
      <div className="pointer-events-none absolute inset-x-12 top-[11vh] h-px bg-white/30" />
      <div className="pointer-events-none absolute inset-x-12 bottom-[11vh] h-px bg-white/30" />
      <div className="absolute inset-x-0 top-[11vh] bottom-[11vh] flex items-center justify-center overflow-y-auto px-8">
        <div className={`my-auto flex w-full flex-col items-center py-8 ${wide ? "max-w-5xl" : "max-w-xl"}`}>{children}</div>
      </div>
    </div>
  )
}
