const PLACEHOLDER_URL = "https://YOUR-DATABASE.upstash.io"
const PLACEHOLDER_TOKEN = "YOUR_UPSTASH_REST_TOKEN"

function redisConfig() {
  const url = process.env.UPSTASH_REDIS_REST_URL?.trim()
  const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim()
  if (!url || !token || url === PLACEHOLDER_URL || token === PLACEHOLDER_TOKEN) return null
  return { url: url.replace(/\/$/, ""), token }
}

export function redisConfigured() {
  return redisConfig() !== null
}

export function redisKey(name: string) {
  const prefix = process.env.CHESS_SCORE_PREFIX?.trim()
  return prefix ? `${prefix}:${name}` : name
}

export function asCount(value: unknown) {
  if (value == null) return 0
  const count = Number(value)
  return Number.isFinite(count) ? count : 0
}

async function redisFetch(path: string, body: unknown) {
  const config = redisConfig()
  if (!config) return null
  return fetch(`${config.url}${path}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${config.token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
    cache: "no-store",
  })
}

export async function redisCommand(args: string[]) {
  const response = await redisFetch("", args)
  if (!response) return null
  const body = (await response.json()) as { result?: unknown; error?: string }
  if (!response.ok || body.error) throw new Error(body.error || "Redis request failed")
  return body.result
}

export async function redisPipeline(commands: string[][]) {
  const response = await redisFetch("/pipeline", commands)
  if (!response) return null
  const body = (await response.json()) as { result?: unknown; error?: string }[] | { error?: string }
  if (!response.ok || !Array.isArray(body)) {
    const error = Array.isArray(body) ? undefined : body.error
    throw new Error(error || "Redis request failed")
  }
  const failed = body.find((entry) => entry.error)
  if (failed?.error) throw new Error(failed.error)
  return body.map((entry) => entry.result)
}
