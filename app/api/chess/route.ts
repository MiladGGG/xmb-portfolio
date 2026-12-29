import { connection } from "next/server"
import { readChessScore, recordChessScore } from "@/lib/chess-score"
import { redisConfigured } from "@/lib/redis"

export async function GET() {
  await connection()
  try {
    return Response.json(await readChessScore(), {
      headers: { "Cache-Control": "no-store" },
    })
  } catch {
    return Response.json({ wins: null, losses: null }, { status: 503 })
  }
}

export async function POST(request: Request) {
  await connection()
  const body = (await request.json().catch(() => null)) as { result?: unknown } | null
  const result = body?.result
  if (result !== "win" && result !== "loss") {
    return Response.json({ error: "Expected win or loss." }, { status: 400 })
  }
  if (!redisConfigured()) {
    return Response.json({ error: "Chess score database is not configured." }, { status: 503 })
  }
  try {
    return Response.json(await recordChessScore(result), {
      headers: { "Cache-Control": "no-store" },
    })
  } catch {
    return Response.json({ error: "Chess score could not be saved." }, { status: 503 })
  }
}
