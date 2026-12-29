"use client"

import { useEffect } from "react"
import { useThree } from "@react-three/fiber"

/** Time between frames while Retro mode is on. */
const SLOW_FRAME_MS = 50

export function FramePace() {
  const invalidate = useThree((state) => state.invalidate)

  useEffect(() => {
    invalidate()
    const id = window.setInterval(() => invalidate(), SLOW_FRAME_MS)
    return () => window.clearInterval(id)
  }, [invalidate])

  return null
}
