"use client"

import { useEffect } from "react"
import { useThree } from "@react-three/fiber"

/** Shared by every canvas so a new model still renders at the slow pace. */
export const SLOW_FRAME_MS = 50

export function FramePace() {
  const invalidate = useThree((state) => state.invalidate)

  useEffect(() => {
    invalidate()
    const id = window.setInterval(() => invalidate(), SLOW_FRAME_MS)
    return () => window.clearInterval(id)
  }, [invalidate])

  return null
}
