"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import type { PreviewProps } from "@/content/site"
import { ChessGame, type ChessResult } from "@/components/preview/fun/ChessGame"
import { ClearPreview } from "@/components/preview/ClearPreview"
import { OverviewIcon } from "@/components/xmb/icons"
import { chessOpponent, chessRemarks, type ChessRemark } from "@/content/chess"

type ChessScore = { wins: number | null; losses: number | null }

export function ChessPreview({ close, item }: PreviewProps) {
  const remarkId = useRef(0)
  const [remark, setRemark] = useState<{ id: number; kind: ChessRemark } | null>(null)
  const [score, setScore] = useState<ChessScore>({ wins: null, losses: null })
  const onRemark = useCallback((kind: ChessRemark) => {
    remarkId.current += 1
    setRemark({ id: remarkId.current, kind: kind })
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
    <ClearPreview close={close}>
      <p className="xmb-kicker">{item.label}</p>
      <div className="flex items-center gap-10 justify-center p-3">


              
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

        <p className="mt-2 text-sm tracking-[0.14em] text-white/60 uppercase tabular-nums">
                Won {score.wins ?? "—"} · Lost {score.losses ?? "—"}
              </p>
      </div>
    <ChessGame onRemark={onRemark} onResult={onResult} />

    </ClearPreview>
  )
}
