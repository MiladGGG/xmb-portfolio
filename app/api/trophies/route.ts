import { connection } from "next/server"
import { redisConfigured } from "@/lib/redis"
import { isTrophyCountId, readTrophyCounts, recordTrophyCounts } from "@/lib/trophy-counts"

export async function GET() {
  await connection()
  try {
    return Response.json(
      { counts: await readTrophyCounts() },
      { headers: { "Cache-Control": "no-store" } },
    )
  } catch {
    return Response.json({ error: "Trophy counts could not be read." }, { status: 503 })
  }
}

export async function POST(request: Request) {
  await connection()
  const body = (await request.json().catch(() => null)) as { ids?: unknown } | null
  const ids = Array.isArray(body?.ids) ? body.ids.filter(isTrophyCountId) : []
  if (ids.length === 0) {
    return Response.json({ error: "Expected trophy ids." }, { status: 400 })
  }
  if (!redisConfigured()) {
    return Response.json({ error: "Trophy counts are not configured." }, { status: 503 })
  }
  try {
    return Response.json(
      { counts: await recordTrophyCounts(ids) },
      { headers: { "Cache-Control": "no-store" } },
    )
  } catch {
    return Response.json({ error: "Trophy counts could not be saved." }, { status: 503 })
  }
}
