"use client"

import { controlHints } from "@/content/guide"

type ControlBarProps = {
  faded: boolean
}

export function ControlBar({ faded }: ControlBarProps) {
  return (
    <ul className={`xmb-controls ${faded ? "is-faded" : ""}`} aria-label="Controls">
      {controlHints.map((hint) => (
        <li key={hint.label} className="xmb-control">
          <span className="xmb-keycap">
            <span className="is-keys">{hint.keys}</span>
            <span className="is-touch">{hint.touch}</span>
          </span>
          <span>{hint.label}</span>
        </li>
      ))}
    </ul>
  )
}
