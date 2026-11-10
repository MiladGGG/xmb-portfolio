"use client"

import { useSyncExternalStore } from "react"
import { unlockTrophy } from "@/components/trophies/trophies"

export type SiteTheme = {
  id: string
  name: string
  background: string
  item: string
  text: string
}

export const themes: SiteTheme[] = [
  { id: "default", name: "Default", background: "#000000", item: "#dadada", text: "#f5f8ff" },
  { id: "cool-blue", name: "Nostalgic", background: "#142645", item: "#EEEEEE", text: "#e5f4ff" },
  { id: "pink-neon", name: "Neon", background: "#1a0614", item: "#ED87D9", text: "#ffd0f0" },
  { id: "crimson-red", name: "Crimson Red", background: "#4B0000", item: "#ccaaaa", text: "#ffe6cc" },
  { id: "violet-night", name: "Violet night", background: "#100818", item: "#b388ff", text: "#f0e6ff" },
]

type SettingsState = {
  themeId: string
  slow: boolean
  background: boolean
  themeChanged: boolean
  slowChanged: boolean
}

const storageKey = "xmb-settings"
const fallback: SettingsState = {
  themeId: "default",
  slow: false,
  background: true,
  themeChanged: false,
  slowChanged: false,
}

const listeners = new Set<() => void>()
let settings = fallback
let loaded = false

function themeId(value: unknown) {
  return themes.some((theme) => theme.id === value) ? (value as string) : fallback.themeId
}

function ensureLoaded() {
  if (loaded || typeof window === "undefined") return
  loaded = true
  try {
    const saved = JSON.parse(window.localStorage.getItem(storageKey) ?? "") as unknown
    if (!saved || typeof saved !== "object") return
    const record = saved as Partial<SettingsState>
    settings = {
      themeId: themeId(record.themeId),
      slow: record.slow === true,
      background: record.background !== false,
      themeChanged: record.themeChanged === true,
      slowChanged: record.slowChanged === true,
    }
  } catch {
    settings = fallback
  }
}

function publish(next: SettingsState) {
  const themeNow = next.themeChanged && !settings.themeChanged
  const slowNow = next.slowChanged && !settings.slowChanged
  settings = next
  window.localStorage.setItem(storageKey, JSON.stringify(next))
  listeners.forEach((listener) => listener())
  if (themeNow) unlockTrophy("themeTrophy")
  if (slowNow) unlockTrophy("slowTrophy")
}

export function subscribeSettings(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export function grantStoredSettingTrophies() {
  ensureLoaded()
  if (settings.themeChanged) unlockTrophy("themeTrophy")
  if (settings.slowChanged) unlockTrophy("slowTrophy")
}

export function getSettings() {
  ensureLoaded()
  return settings
}

export function getServerSettings() {
  return fallback
}

export function useSettings() {
  return useSyncExternalStore(subscribeSettings, getSettings, getServerSettings)
}

export function themeFrom(state: SettingsState) {
  return themes.find((theme) => theme.id === state.themeId) ?? themes[0]
}

export function selectTheme(id: string) {
  ensureLoaded()
  if (!themes.some((theme) => theme.id === id) || id === settings.themeId) return
  publish({ ...settings, themeId: id, themeChanged: true })
}

export function resetSettings() {
  ensureLoaded()
  settings = { ...fallback }
  window.localStorage.removeItem(storageKey)
  listeners.forEach((listener) => listener())
}

export function setSlowMode(slow: boolean) {
  ensureLoaded()
  if (slow === settings.slow) return
  publish({ ...settings, slow, slowChanged: true })
}

export function setBackground(background: boolean) {
  ensureLoaded()
  if (background === settings.background) return
  publish({ ...settings, background })
}
