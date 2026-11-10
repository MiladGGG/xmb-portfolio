"use client"

import { useEffect } from "react"
import type { PreviewProps } from "@/content/site"
import { ClearPreview } from "@/components/preview/ClearPreview"
import { unlockTrophy } from "@/components/trophies/trophies"

export function AboutPreview({ close, item }: PreviewProps) {
  useEffect(() => {
    unlockTrophy("aboutTrophy")
  }, [])

  return (
    <ClearPreview close={close}>
      {item.year ? <p className="xmb-kicker">{item.year}</p> : null}
      <h2 className="xmb-heading">{item.label}</h2>
      {item.summary ? <p className="mt-3 text-sm text-white/60">{item.summary}</p> : null}
      {item.image ? (
        <img src={item.image} alt="" className="mt-6 h-40 w-full max-w-md object-cover" />
      ) : null}
      {item.description ? (
        <p className="mt-4 max-w-md text-center text-lg leading-relaxed text-white/78">{item.description}</p>
      ) : null}
      {item.tags && item.tags.length > 0 ? (
        <p className="mt-4 text-sm text-white/50">{item.tags.join("   ")}</p>
      ) : null}
      {item.summaryExtra}
    </ClearPreview>
  )
}
