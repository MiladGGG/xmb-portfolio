"use client"

import { useEffect, useState } from "react"
import { getTrophies, useTrophies } from "@/components/trophies/trophies"

export function GuideBubble() {
  const trophies = useTrophies()
  const [visible, setVisible] = useState(false)
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    if (!getTrophies().includes("arrows")) setVisible(true)
  }, [])

  useEffect(() => {
    if (visible && trophies.includes("arrows")) setLeaving(true)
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
        <span>← → column</span>
        <span>↑ ↓ item</span>
        <span>Enter open</span>
      </p>
      <button type="button" aria-label="Dismiss navigation guide" onClick={() => setLeaving(true)}>
        ×
      </button>
    </div>
  )
}
