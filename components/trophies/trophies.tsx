"use client"

import { useSyncExternalStore } from "react"
import toast, { Toaster } from "react-hot-toast"

export { Toaster }

export type TrophyId =
  | "aboutTrophy"
  | "arrowsTrophy"
  | "foundTrophy"
  | "themeTrophy"
  | "slowTrophy"
  | "counterTrophy"
  | "konamiTrophy"
  | "chessTrophy"
  | "platinumTrophy"

export type Trophy = {
  id: TrophyId
  rank: string
  name: string
  detail: string
  emoji: string
}

export const trophies: Trophy[] = [
  {
    id: "aboutTrophy",
    rank: "Bronze",
    name: "Read about me",
    detail: "Opened the introduction.",
    emoji: "🥉",
  },
  {
    id: "arrowsTrophy",
    rank: "Bronze",
    name: "Used the arrows",
    detail: "Moved through the menu with the arrow keys.",
    emoji: "🥉",
  },
  {
    id: "foundTrophy",
    rank: "Silver",
    name: "Found the trophies",
    detail: "Opened the trophy list.",
    emoji: "🥈",
  },
  {
    id: "themeTrophy",
    rank: "Silver",
    name: "Changed the theme",
    detail: "Picked a new set of colours.",
    emoji: "🥈",
  },
  {
    id: "slowTrophy",
    rank: "Silver",
    name: "Used retro mode",
    detail: "Turned on retro mode.",
    emoji: "🥈",
  },
  {
    id: "counterTrophy",
    rank: "Gold",
    name: "Counted to 10",
    detail: "The counter reached 10.",
    emoji: "🥇",
  },
  {
    id: "konamiTrophy",
    rank: "Gold",
    name: "Konami code",
    detail: "Up, up, down, down, left, right, left, right, B, A.",
    emoji: "🥇",
  },
  {
    id: "chessTrophy",
    rank: "Gold",
    name: "Won at chess",
    detail: "Checkmated the 1320-rated opponent.",
    emoji: "🥇",
  },
  {
    id: "platinumTrophy",
    rank: "Platinum",
    name: "All of them",
    detail: "Every other trophy is unlocked.",
    emoji: "🏆",
  },
]

const storageKey = "xmb-trophies"
const reportedKey = "xmb-trophy-reported"
const listeners = new Set<() => void>()
const pendingReports = new Map<TrophyId, Promise<void>>()
const reportListeners = new Set<() => void>()
let unlocked: TrophyId[] = []
let loaded = false

function ensureLoaded() {
  if (loaded || typeof window === "undefined") return
  loaded = true
  try {
    const saved = JSON.parse(window.localStorage.getItem(storageKey) ?? "[]") as unknown
    if (!Array.isArray(saved)) return
    const next: TrophyId[] = []
    for (const id of saved) {
      const legacy: Record<string, TrophyId> = {
        bronze: "aboutTrophy",
        arrows: "arrowsTrophy",
        silver: "foundTrophy",
        gold: "counterTrophy",
        platinum: "platinumTrophy",
      }
      const mapped = legacy[id] ?? id
      if (!trophies.some((trophy) => trophy.id === mapped)) continue
      const trophyId = mapped as TrophyId
      if (!next.includes(trophyId)) next.push(trophyId)
    }
    unlocked = next
    if (next.length !== saved.length || next.some((id, index) => id !== saved[index])) {
      window.localStorage.setItem(storageKey, JSON.stringify(next))
    }
  } catch {
    unlocked = []
  }
}

function persist() {
  window.localStorage.setItem(storageKey, JSON.stringify(unlocked))
  listeners.forEach((listener) => listener())
}

function showTrophy(trophy: Trophy) {
  toast.custom(
    (t) => (
      <div
        className={`${
          t.visible ? "animate-custom-enter" : "animate-custom-leave"
        } pointer-events-auto flex w-[min(320px,calc(100vw-32px))] items-center gap-3 border-l-2 bg-black px-4 py-3 shadow-2xl`}
        style={{
          borderColor: "var(--xmb-item, #dadada)",
          color: "var(--xmb-text, #f5f8ff)",
        }}
      >
        <span className="text-2xl leading-none">{trophy.emoji}</span>
        <span className="min-w-0 flex-1">
          <span className="block text-[10px] tracking-[0.16em] uppercase opacity-45">{trophy.rank}</span>
          <span className="block truncate text-sm">{trophy.name}</span>
        </span>
      </div>
    ),
    { duration: 3000, position: "top-center" },
  )
}

function readReported(): TrophyId[] {
  try {
    const saved = JSON.parse(window.localStorage.getItem(reportedKey) ?? "[]") as unknown
    if (!Array.isArray(saved)) return []
    return saved.filter((id): id is TrophyId => trophies.some((trophy) => trophy.id === id))
  } catch {
    return []
  }
}

function rememberReported(ids: TrophyId[]) {
  const next = readReported()
  for (const id of ids) if (!next.includes(id)) next.push(id)
  window.localStorage.setItem(reportedKey, JSON.stringify(next))
}

function sendTrophyCounts(ids: TrophyId[]) {
  return fetch("/api/trophies", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ids }),
    cache: "no-store",
  }).then((response) => {
    if (!response.ok) return
    rememberReported(ids)
    reportListeners.forEach((listener) => listener())
  })
}

export function subscribeTrophyReports(listener: () => void) {
  reportListeners.add(listener)
  return () => {
    reportListeners.delete(listener)
  }
}

export function reportUnlockedTrophies(ids?: TrophyId[]) {
  ensureLoaded()
  const reported = new Set(readReported())
  const source = ids ?? unlocked
  const waiting: Promise<void>[] = []
  const fresh: TrophyId[] = []
  for (const id of source) {
    if (!unlocked.includes(id) || reported.has(id)) continue
    const pending = pendingReports.get(id)
    if (pending) {
      waiting.push(pending)
      continue
    }
    fresh.push(id)
  }
  if (fresh.length > 0) {
    const task = sendTrophyCounts(fresh).finally(() => {
      for (const id of fresh) pendingReports.delete(id)
    })
    for (const id of fresh) pendingReports.set(id, task)
    waiting.push(task)
  }
  return Promise.all(waiting).then(() => {})
}

function grant(id: TrophyId) {
  if (unlocked.includes(id)) return
  unlocked = [...unlocked, id]
  persist()
  const trophy = trophies.find((entry) => entry.id === id)
  if (trophy) showTrophy(trophy)
  void reportUnlockedTrophies([id])
}

export function clearTrophies() {
  ensureLoaded()
  unlocked = []
  window.localStorage.removeItem(storageKey)
  listeners.forEach((listener) => listener())
}

export function unlockTrophy(id: Exclude<TrophyId, "platinumTrophy">) {
  ensureLoaded()
  if (!unlocked.includes(id)) grant(id)
  const earned = trophies.every((trophy) => trophy.id === "platinumTrophy" || unlocked.includes(trophy.id))
  if (earned && !unlocked.includes("platinumTrophy")) {
    window.setTimeout(() => grant("platinumTrophy"), 450)
  }
}

export function subscribeTrophies(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export function getTrophies() {
  ensureLoaded()
  return unlocked
}

const serverTrophies: TrophyId[] = []

export function getServerTrophies(): TrophyId[] {
  return serverTrophies
}

export function useTrophies() {
  return useSyncExternalStore(subscribeTrophies, getTrophies, getServerTrophies)
}
