"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { ChessGame, type ChessResult } from "@/components/preview/fun/ChessGame"
import { PreviewClose } from "@/components/preview/PreviewClose"
import { OverviewIcon } from "@/components/xmb/icons"
import { chessOpponent, chessRemarks, type ChessRemark } from "@/content/chess"
import type { PreviewProps } from "@/content/site"

type ChessScore = { wins: number | null; losses: number | null }

export function ChessPreview({ close }: PreviewProps) {
  const remarkId = useRef(0)
  const [remark, setRemark] = useState<{ id: number; kind: ChessRemark } | null>(null)
  const [score, setScore] = useState<ChessScore>({ wins: null, losses: null })
  const onRemark = useCallback((kind: ChessRemark) => {
    remarkId.current += 1
    setRemark({ id: remarkId.current, kind })
  }, [])

  useEffect(() => {
    let cancelled = false
    fetch("/api/chess", { cache: "no-store" })
      .then((response) => (response.ok ? response.json() : null))
      .then((score: ChessScore | null) => {
        if (!cancelled && score) setScore(score)
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [])

  const onResult = useCallback((result: ChessResult) => {
    fetch("/api/chess", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ result: result === "win" ? "win" : "loss" }),
      cache: "no-store",
    })
      .then((response) => (response.ok ? response.json() : null))
      .then((score: ChessScore | null) => {
        if (score) setScore(score)
      })
      .catch(() => {})
  }, [])

  return (
    <div className="xmb-clear" onClick={close}>
      <div className="xmb-clear-close" onClick={(event) => event.stopPropagation()}>
        <PreviewClose close={close} />
      </div>
      <div className="absolute inset-0 flex items-start justify-center overflow-y-auto px-8 pt-[calc(11vh+2rem)] pb-2">
        <div
          className="flex w-full flex-col items-center"
          onClick={(event) => event.stopPropagation()}
        >
          <div className="flex items-center justify-center gap-10 p-3">
            <div className="relative flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center text-white">
                <OverviewIcon />
              </span>
              {remark ? (
                <p
                  key={remark.id}
                  className={`xmb-remark ${remark.kind === "win" || remark.kind === "lose" ? "is-final" : ""}`}
                  onAnimationEnd={() => setRemark((current) => (current?.id === remark.id ? null : current))}
                >
                  {chessRemarks[remark.kind]}
                </p>
              ) : null}
              <p className="text-lg font-light">{chessOpponent}</p>
            </div>
            <div className="mt-2 text-sm tracking-[0.14em] text-white/60 uppercase tabular-nums">
              <p className="text-xs text-center text-white/40">Global score:</p>
              Won {score.wins ?? "—"} · Lost {score.losses ?? "—"}
            </div>
          </div>
          <ChessGame onRemark={onRemark} onResult={onResult} />
        </div>
      </div>
    </div>
  )
}
