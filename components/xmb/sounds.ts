let audio: AudioContext | null = null

function context() {
  if (typeof window === "undefined") return null
  const Ctx =
    window.AudioContext ||
    (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
  if (!Ctx) return null
  if (!audio) audio = new Ctx()
  return audio
}

function blip(options: {
  from: number
  to: number
  duration: number
  gain: number
}) {
  const ctx = context()
  if (!ctx) return
  if (ctx.state === "suspended") void ctx.resume()

  const now = ctx.currentTime
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  osc.type = "sine"
  osc.frequency.setValueAtTime(options.from, now)
  osc.frequency.exponentialRampToValueAtTime(options.to, now + options.duration)
  gain.gain.setValueAtTime(0.0001, now)
  gain.gain.exponentialRampToValueAtTime(options.gain, now + 0.012)
  gain.gain.exponentialRampToValueAtTime(0.0001, now + options.duration)
  osc.connect(gain)
  gain.connect(ctx.destination)
  osc.start(now)
  osc.stop(now + options.duration + 0.02)
}

export function playMove(muted: boolean) {
  if (muted) return
  blip({ from: 760, to: 430, duration: 0.07, gain: 0.04 })
}

export function playConfirm(muted: boolean) {
  if (muted) return
  blip({ from: 540, to: 860, duration: 0.08, gain: 0.045 })
  window.setTimeout(() => {
    blip({ from: 860, to: 1280, duration: 0.07, gain: 0.035 })
  }, 60)
}
