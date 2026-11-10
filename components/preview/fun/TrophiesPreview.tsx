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
    unlockTrophy("silver")
  }, [])

  const ranks = ["Bronze", "Silver", "Gold", "Platinum"]

  return (
    <ClearPreview close={close} wide>
      <p className="text-sm tracking-[0.18em] text-white/45 uppercase">Trophies</p>
      <h2 className="mt-3 text-4xl font-medium">Collection</h2>
      <div className="mt-8 grid w-full grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-4">
        {ranks.map((rank) => (
          <section key={rank}>
            <h3 className="text-xs tracking-[0.16em] text-white/45 uppercase">{rank}</h3>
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
          <div className="rounded-2xl bg-[#161616] px-5 py-4 text-white">
            <p className="text-sm">Remove all trophies?</p>
            <div className="mt-4 flex justify-center gap-2">
              <button
                type="button"
                autoFocus
                className="cursor-pointer rounded-lg bg-white px-3 py-2 text-sm text-black"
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
                className="cursor-pointer rounded-lg px-3 py-2 text-sm text-white/70"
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
            className="cursor-pointer rounded-lg bg-white px-3 py-2 text-sm text-black"
          >
            Remove all
          </button>
        )}
      </div>
    </ClearPreview>
  )
}
