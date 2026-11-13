import { trophies, type TrophyId } from "@/content/trophies"
import { asCount, redisCommand, redisConfigured, redisKey, redisPipeline } from "@/lib/redis"

export const trophyCountIds: TrophyId[] = trophies.map((trophy) => trophy.id)

export type TrophyCountId = TrophyId

export type TrophyCounts = Record<TrophyCountId, number | null>

function emptyCounts(): TrophyCounts {
  return Object.fromEntries(trophyCountIds.map((id) => [id, null])) as TrophyCounts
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
