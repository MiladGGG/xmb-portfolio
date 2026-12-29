"use client"

import { ClearPreview } from "@/components/preview/ClearPreview"
import { selectTheme, setBackground, setSlowMode, themeFrom, themes, useSettings } from "@/content/settings"
import type { PreviewProps } from "@/content/site"

export function SettingsPreview({ close, item, column }: PreviewProps) {
  const settings = useSettings()
  const theme = themeFrom(settings)

  return (
    <ClearPreview close={close}>
      <p className="xmb-kicker">{item.year ?? column.label}</p>
      <h2 className="xmb-heading">{item.label}</h2>
      {item.description ? <p className="xmb-prose mt-4">{item.description}</p> : null}
      <ul className="mt-5 flex w-full flex-col gap-2">
        {themes.map((entry) => {
          const selected = entry.id === theme.id
          return (
            <li key={entry.id}>
              <button
                type="button"
                aria-pressed={selected}
                onClick={() => selectTheme(entry.id)}
                className={`xmb-button is-row ${selected ? "is-on" : ""}`}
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
          className="xmb-button"
        >
          Retro mode {settings.slow ? "on" : "off"}
        </button>
        <button
          type="button"
          aria-pressed={settings.background}
          onClick={() => setBackground(!settings.background)}
          className="xmb-button"
        >
          Background {settings.background ? "on" : "off"}
        </button>
      </div>
    </ClearPreview>
  )
}
