"use client"

import type { PreviewProps } from "@/content/site"
import { ClearPreview } from "@/components/preview/ClearPreview"
import { selectTheme, setBackground, setSlowMode, themeFrom, themes, useSettings } from "@/content/settings"

export function SettingsPreview({ close }: PreviewProps) {
  const settings = useSettings()
  const theme = themeFrom(settings)

  return (
    <ClearPreview close={close}>
      <p className="text-sm tracking-[0.18em] text-white/45 uppercase">System</p>
      <h2 className="mt-3 text-4xl font-medium">Settings</h2>
      <p className="mt-4 text-sm text-white/60">Background, column items, and text.</p>
      <ul className="mt-5 flex w-full flex-col gap-2">
        {themes.map((entry) => {
          const selected = entry.id === theme.id
          return (
            <li key={entry.id}>
              <button
                type="button"
                aria-pressed={selected}
                onClick={() => selectTheme(entry.id)}
                className={`flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2 text-left ${
                  selected ? "bg-white/15" : "bg-white/5 hover:bg-white/10"
                }`}
              >
                <span className="flex shrink-0 gap-1" aria-hidden="true">
                  <span className="h-4 w-4 rounded-full" style={{ background: entry.background, boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.35)" }} />
                  <span className="h-4 w-4 rounded-full" style={{ background: entry.item }} />
                  <span className="h-4 w-4 rounded-full" style={{ background: entry.text }} />
                </span>
                <span className="text-base">{entry.name}</span>
              </button>
            </li>
          )
        })}
      </ul>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          aria-pressed={settings.slow}
          onClick={() => setSlowMode(!settings.slow)}
          className="cursor-pointer rounded-full bg-white px-5 py-2.5 text-sm text-black"
        >
          Retro mode {settings.slow ? "on" : "off"}
        </button>
        <button
          type="button"
          aria-pressed={settings.background}
          onClick={() => setBackground(!settings.background)}
          className="cursor-pointer rounded-full bg-white px-5 py-2.5 text-sm text-black"
        >
          Background {settings.background ? "on" : "off"}
        </button>
      </div>
    </ClearPreview>
  )
}
