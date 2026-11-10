import { asCount, redisCommand, redisConfigured, redisKey, redisPipeline } from "@/lib/redis"

export const trophyCountIds = [
  "aboutTrophy",
  "arrowsTrophy",
  "foundTrophy",
  "themeTrophy",
  "slowTrophy",
  "counterTrophy",
  "konamiTrophy",
  "chessTrophy",
  "platinumTrophy",
] as const

export type TrophyCountId = (typeof trophyCountIds)[number]

export type TrophyCounts = Record<TrophyCountId, number | null>

function emptyCounts(): TrophyCounts {
  return {
    aboutTrophy: null,
    arrowsTrophy: null,
    foundTrophy: null,
    themeTrophy: null,
    slowTrophy: null,
    counterTrophy: null,
    konamiTrophy: null,
    chessTrophy: null,
    platinumTrophy: null,
  }
}

function countKey(id: TrophyCountId) {
  return redisKey(`trophy:${id}`)
}

export function isTrophyCountId(id: unknown): id is TrophyCountId {
  return typeof id === "string" && trophyCountIds.some((trophyId) => trophyId === id)
}

export async function readTrophyCounts(): Promise<TrophyCounts> {
  if (!redisConfigured()) return emptyCounts()
  const result = await redisCommand(["MGET", ...trophyCountIds.map(countKey)])
  const values = Array.isArray(result) ? result : []
  const counts = emptyCounts()
  trophyCountIds.forEach((id, index) => {
    counts[id] = asCount(values[index])
  })
  return counts
}

export async function recordTrophyCounts(ids: TrophyCountId[]): Promise<TrophyCounts> {
  if (!redisConfigured()) return emptyCounts()
  const unique = trophyCountIds.filter((id) => ids.includes(id))
  if (unique.length > 0) {
    await redisPipeline(unique.map((id) => ["INCR", countKey(id)]))
  }
  return readTrophyCounts()
}
