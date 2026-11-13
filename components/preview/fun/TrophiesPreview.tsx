"use client"

import { useEffect, useState } from "react"
import type { PreviewProps } from "@/content/site"
import { ClearPreview } from "@/components/preview/ClearPreview"
import {
  clearTrophies,
  reportUnlockedTrophies,
  subscribeTrophyReports,
  trophies,
  unlockTrophy,
  useTrophies,
  type TrophyId,
} from "@/components/trophies/trophies"
import { resetSettings } from "@/content/settings"

export function TrophiesPreview({ close, item, column }: PreviewProps) {
  const unlocked = useTrophies()
  const [confirming, setConfirming] = useState(false)
  const [counts, setCounts] = useState<Partial<Record<TrophyId, number | null>>>({})

  useEffect(() => {
    let cancelled = false
    const load = () => {
      void fetch("/api/trophies", { cache: "no-store" })
        .then((response) => (response.ok ? response.json() : null))
        .then((data: { counts?: Partial<Record<TrophyId, number | null>> } | null) => {
          if (!cancelled && data?.counts) setCounts(data.counts)
        })
        .catch(() => {})
    }
    const unsubscribe = subscribeTrophyReports(() => {
      if (!cancelled) load()
    })
    unlockTrophy("foundTrophy")
    void reportUnlockedTrophies().finally(() => {
      if (!cancelled) load()
    })
    return () => {
      cancelled = true
      unsubscribe()
    }
  }, [])

  const ranks = trophies.reduce<string[]>((list, trophy) => {
    if (!list.includes(trophy.rank)) list.push(trophy.rank)
    return list
  }, [])

  return (
    <ClearPreview close={close} wide>
      <p className="xmb-kicker">{item.year ?? column.label}</p>
      <h2 className="xmb-heading">{item.label}</h2>
      <div className="mt-8 grid w-full grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-4">
        {ranks.map((rank) => (
          <section key={rank}>
            <h3 className="xmb-rank">{rank}</h3>
            <ul className="mt-4 flex flex-col gap-4">
              {trophies
                .filter((trophy) => trophy.rank === rank)
                .map((trophy) => {
                  const earned = unlocked.includes(trophy.id)
                  return (
                    <li key={trophy.id} className={earned ? "" : "opacity-40"}>
                      <span className="text-2xl leading-none">{trophy.emoji}</span>
                      <span className="mt-2 block text-base">{trophy.name}</span>
                      <span className="mt-1 block text-sm text-white/55">{earned ? trophy.detail : "Locked"}</span>
                      <span className="mt-1 block text-xs tabular-nums text-white/45">
                        {counts[trophy.id] == null ? "-" : `${counts[trophy.id]} users have earned this trophy`}
                      </span>
                    </li>
                  )
                })}
            </ul>
          </section>
        ))}
      </div>
      <div className="mt-10">
        {confirming ? (
          <div className="xmb-card">
            <p className="text-sm">Remove all trophies?</p>
            <div className="mt-4 flex justify-center gap-2">
              <button
                type="button"
                autoFocus
                className="xmb-button"
                onClick={() => {
                  resetSettings()
                  clearTrophies()
                  setConfirming(false)
                }}
              >
                Remove
              </button>
              <button
                type="button"
                className="xmb-button is-quiet"
                onClick={() => setConfirming(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setConfirming(true)}
            className="xmb-button"
          >
            Remove all
          </button>
        )}
      </div>
    </ClearPreview>
  )
}
