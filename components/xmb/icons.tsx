import type { SVGProps } from "react"
import type { XmbColumn } from "@/content/site"

function Glyph(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="42"
      height="42"
      viewBox="0 0 42 42"
      fill="currentColor"
      aria-hidden="true"
      {...props}
    />
  )
}

export function AboutIcon() {
  return (
    <Glyph>
      <circle cx="21" cy="15" r="6.2" />
      <path d="M8.2 35.2c1.7-6.6 6.4-9.8 12.8-9.8s11.1 3.2 12.8 9.8c-3.4 1.5-7.8 2.3-12.8 2.3s-9.4-.8-12.8-2.3z" />
    </Glyph>
  )
}

export function ProjectsIcon() {
  return (
    <Glyph>
      <rect x="6.5" y="6.5" width="12" height="12" rx="2.2" />
      <rect x="23.5" y="6.5" width="12" height="12" rx="2.2" />
      <rect x="6.5" y="23.5" width="12" height="12" rx="2.2" />
      <rect x="23.5" y="23.5" width="12" height="12" rx="2.2" />
    </Glyph>
  )
}

export function ExperienceIcon() {
  return (
    <Glyph>
      <rect x="7" y="9" width="28" height="6" rx="1.6" />
      <rect x="11" y="18.5" width="20" height="6" rx="1.6" />
      <rect x="15" y="28" width="12" height="6" rx="1.6" />
    </Glyph>
  )
}

export function ContactIcon() {
  return (
    <Glyph>
      <path
        fillRule="evenodd"
        d="M5.5 11.5h31v19h-31v-19zm3.2 3.1 12.3 8.1 12.3-8.1V27h-24.6V14.6z"
      />
    </Glyph>
  )
}

export function ItemIcon() {
  return (
    <svg width="48" height="48" viewBox="0 0 36 36" fill="currentColor" aria-hidden="true">
      <rect x="2.5" y="2.5" width="31" height="31" rx="6" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="13" cy="14" r="2.6" />
      <path d="M8 27.5 14.2 19l4.4 4.2 3.6-4.4 5.8 8.7H8z" />
    </svg>
  )
}

export function SpeakerIcon({ muted }: { muted: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path d="M3 7.2h2.4L9 4.2v9.6L5.4 10.8H3V7.2z" fill="currentColor" />
      {muted ? (
        <path d="M11 6.8 15.2 11m0-4.2L11 11" stroke="currentColor" strokeWidth="1.4" />
      ) : (
        <path
          d="M11.2 6.4a3.6 3.6 0 0 1 0 5.2M13.1 4.6a6 6 0 0 1 0 8.8"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      )}
    </svg>
  )
}

export const columnIcons: Record<XmbColumn["id"], typeof AboutIcon> = {
  about: AboutIcon,
  projects: ProjectsIcon,
  experience: ExperienceIcon,
  contact: ContactIcon,
}
