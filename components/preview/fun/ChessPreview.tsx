"use client"

import { useCallback, useRef, useState } from "react"
import type { PreviewProps } from "@/content/site"
import { ChessGame, type ChessRemark } from "@/components/preview/fun/ChessGame"
import { ClearPreview } from "@/components/preview/ClearPreview"

const remarks: Record<ChessRemark, string> = {
  start: "You have White. I'll take Black.",
  check: "I have you in check.",
  win: "That's mate. You got me.",
  lose: "That's mate. I have this one.",
}

export function ChessPreview({ close }: PreviewProps) {
  const remarkId = useRef(0)
  const [remark, setRemark] = useState<{ id: number; kind: ChessRemark } | null>(null)
  const onRemark = useCallback((kind: ChessRemark) => {
    remarkId.current += 1
    setRemark({ id: remarkId.current, kind: kind })
  }, [])

  return (
    <ClearPreview close={close}>
      <p className="text-sm tracking-[0.18em] text-white/45 uppercase">Beat me at chess</p>
      <div className="relative mt-14 flex items-center gap-3">
        <img src="/placeholders/portrait.svg" alt="" className="h-12 w-12" />
        {remark ? (
          <p
            key={remark.id}
            className={`xmb-remark ${remark.kind === "win" || remark.kind === "lose" ? "is-final" : ""}`}
            onAnimationEnd={() => setRemark((current) => (current?.id === remark.id ? null : current))}
          >
            {remarks[remark.kind]}
          </p>
        ) : null}
        <p className="text-lg font-light">Cornelius</p>
        <span className="group relative">
          <button
            type="button"
            aria-describedby="chess-opponent-info"
            className="grid h-5 w-5 cursor-pointer place-items-center rounded-full border border-white/30 text-[11px] text-white/70"
          >
            i
          </button>
          <span
            id="chess-opponent-info"
            role="tooltip"
            className="invisible absolute top-7 left-1/2 z-10 w-56 -translate-x-1/2 rounded-lg bg-white px-3 py-2 text-left text-xs leading-relaxed text-black group-hover:visible group-focus-within:visible"
          >
            This is a chess engine, tuned to my skill level. Good luck...
          </span>
        </span>
      </div>
        <div className="mt-2 w-[min(58vh,520px)]">
        <ChessGame onRemark={onRemark} />
      </div>
    </ClearPreview>
  )
}
