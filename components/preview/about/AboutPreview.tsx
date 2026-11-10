"use client"

import { useEffect } from "react"
import type { PreviewProps } from "@/content/site"
import { ClearPreview } from "@/components/preview/ClearPreview"
import { unlockTrophy } from "@/components/trophies/trophies"

export function AboutPreview({ close }: PreviewProps) {
  useEffect(() => {
    unlockTrophy("aboutTrophy")
  }, [])

  return (
    <ClearPreview close={close}>
      <p className="text-sm tracking-[0.18em] text-white/45 uppercase">About</p>
      <h2 className="mt-3 text-4xl font-medium">Cornelius</h2>
      <p className="mt-4 max-w-md text-center text-lg leading-relaxed text-white/78">
        Designer and engineer making quiet, precise interfaces. This is a short stand-in until the real introduction is written.
      </p>
      <p className="mt-4 text-sm text-white/50">Interface, engineering, and the space between them.</p>
    </ClearPreview>
  )
}
