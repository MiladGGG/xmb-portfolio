"use client"

import { useEffect, useState } from "react"
import type { PreviewProps } from "@/content/site"
import { ClearPreview } from "@/components/preview/ClearPreview"
import { unlockTrophy } from "@/components/trophies/trophies"

export function CounterPreview({ close }: PreviewProps) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (count >= 10) unlockTrophy("gold")
  }, [count])

  return (
    <ClearPreview close={close}>
      <p className="text-sm tracking-[0.18em] text-white/45 uppercase">Counter</p>
      <p className="mt-4 text-8xl tabular-nums">{count}</p>
      <button
        type="button"
        onClick={() => setCount((value) => value + 1)}
        className="mt-8 cursor-pointer rounded-full bg-white px-6 py-3 text-base text-black"
      >
        Add one
      </button>
    </ClearPreview>
  )
}
