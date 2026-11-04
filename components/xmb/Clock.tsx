"use client"

import { useEffect, useState } from "react"

export function Clock() {
  const [now, setNow] = useState<Date | null>(null)

  useEffect(() => {
    const tick = () => setNow(new Date())
    tick()
    const id = window.setInterval(tick, 1000)
    return () => window.clearInterval(id)
  }, [])

  const time = now
    ? now.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" })
    : ""
  const date = now
    ? now.toLocaleDateString(undefined, {
        weekday: "short",
        month: "short",
        day: "numeric",
      })
    : ""

  return (
    <p className="min-w-28 text-right leading-tight" aria-label={now ? `${date} ${time}` : "Clock"}>
      <span className="block text-[22px] font-light tracking-wide text-white">{time}</span>
      <span className="block text-[11px] font-light tracking-[0.14em] text-white/55 uppercase">
        {date}
      </span>
    </p>
  )
}
