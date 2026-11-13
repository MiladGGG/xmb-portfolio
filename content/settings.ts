"use client"

import { useSyncExternalStore } from "react"
import { unlockTrophy } from "@/components/trophies/trophies"
import { settingsStorageKey, themes, type SiteTheme } from "@/content/themes"

export type { SiteTheme }
export { themes }

type SettingsState = {
  themeId: string
  slow: boolean
  background: boolean
  themeChanged: boolean
  slowChanged: boolean
}

const storageKey = settingsStorageKey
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
