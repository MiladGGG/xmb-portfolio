"use client"

import { useEffect, useState } from "react"
import type { PreviewProps } from "@/content/site"
import { ClearPreview } from "@/components/preview/ClearPreview"
import { unlockTrophy } from "@/components/trophies/trophies"

export function CounterPreview({ close, item, column }: PreviewProps) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (count >= 10) unlockTrophy("counterTrophy")
  }, [count])

  return (
    <ClearPreview close={close}>
      <p className="xmb-kicker">{item.year ?? column.label}</p>
      <h2 className="xmb-heading">{item.label}</h2>
      <p className="mt-4 text-8xl tabular-nums">{count}</p>
      <button
        type="button"
        onClick={() => setCount((value) => value + 1)}
        className="xmb-button mt-8"
      >
        Add one
      </button>
    </ClearPreview>
  )
}
