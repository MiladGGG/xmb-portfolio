const listeners = new Set<() => void>()
let muted = false
let loaded = false

function ensureLoaded() {
  if (loaded || typeof window === "undefined") return
  loaded = true
  muted = window.localStorage.getItem("xmb-muted") === "1"
}

export function subscribeMuted(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export function getMuted() {
  ensureLoaded()
  return muted
}

export function getServerMuted() {
  return false
}

export function setMuted(next: boolean) {
  muted = next
  window.localStorage.setItem("xmb-muted", next ? "1" : "0")
  listeners.forEach((listener) => listener())
}
