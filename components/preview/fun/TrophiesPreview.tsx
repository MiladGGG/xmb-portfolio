"use client"

import { useEffect, useState } from "react"
import type { PreviewProps } from "@/content/site"
import { ClearPreview } from "@/components/preview/ClearPreview"
import { clearTrophies, trophies, unlockTrophy, useTrophies } from "@/components/trophies/trophies"
import { resetSettings } from "@/content/settings"

export function TrophiesPreview({ close }: PreviewProps) {
  const unlocked = useTrophies()
  const [confirming, setConfirming] = useState(false)

  useEffect(() => {
    unlockTrophy("foundTrophy")
  }, [])

  const ranks = ["Bronze", "Silver", "Gold", "Platinum"]

  return (
    <ClearPreview close={close} wide>
      <p className="xmb-kicker">Trophies</p>
      <h2 className="xmb-heading">Collection</h2>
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
                className="xmb-button-quiet"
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
