import { asCount, redisCommand, redisConfigured, redisKey } from "@/lib/redis"

export type ChessScore = {
  wins: number | null
  losses: number | null
}

function scoreKey(name: "wins" | "losses") {
  return redisKey(`chess:${name}`)
}

export function chessScoreConfigured() {
  return redisConfigured()
}

export async function readChessScore(): Promise<ChessScore> {
  if (!redisConfigured()) return { wins: null, losses: null }
  const result = await redisCommand(["MGET", scoreKey("wins"), scoreKey("losses")])
  const [wins, losses] = Array.isArray(result) ? result : [null, null]
  return { wins: asCount(wins), losses: asCount(losses) }
}

export async function recordChessScore(result: "win" | "loss"): Promise<ChessScore> {
  if (!redisConfigured()) return { wins: null, losses: null }
  await redisCommand(["INCR", scoreKey(result === "win" ? "wins" : "losses")])
  return readChessScore()
}
