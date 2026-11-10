"use client"

import { useEffect, useState } from "react"
import { guideDismissLabel, guideIsFinished, guideLines } from "@/content/guide"
import { useTrophies } from "@/components/trophies/trophies"

export function GuideBubble() {
  const trophies = useTrophies()
  const [visible, setVisible] = useState(false)
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    if (!guideIsFinished()) setVisible(true)
  }, [])

  useEffect(() => {
    if (visible && guideIsFinished()) setLeaving(true)
  }, [trophies, visible])

  if (!visible) return null

  return (
    <div
      className={`xmb-hint ${leaving ? "is-leaving" : ""}`}
      onTransitionEnd={(event) => {
        if (event.propertyName === "opacity" && leaving) setVisible(false)
      }}
    >
      <p>
        {guideLines.map((line) => (
          <span key={line}>{line}</span>
        ))}
      </p>
      <button type="button" aria-label={guideDismissLabel} onClick={() => setLeaving(true)}>
        ×
      </button>
    </div>
  )
}
