import type { SVGProps } from "react"

function Glyph(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="42" height="42" viewBox="0 0 42 42" fill="currentColor" aria-hidden="true" {...props} />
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

export function FunIcon() {
  return (
    <Glyph viewBox="-117.4 -117.4 1258.8 1258.8">
      <path d="M512 800l-218.688 114.944a41.6 41.6 0 0 1-60.288-43.776l41.792-243.52-176.96-172.416a41.6 41.6 0 0 1 23.04-70.912l244.48-35.52L474.688 127.36a41.6 41.6 0 0 1 74.56 0l109.376 221.504 244.48 35.52a41.6 41.6 0 0 1 23.04 70.912l-176.96 172.416 41.792 243.52a41.6 41.6 0 0 1-60.352 43.776L512 800z" />
    </Glyph>
  )
}

export function SystemIcon() {
  return (
    <Glyph fill="none">
      <path d="M8 14h26M8 21h26M8 28h26" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="15.2" cy="14" r="2.6" fill="currentColor" />
      <circle cx="26.2" cy="21" r="2.6" fill="currentColor" />
      <circle cx="18.6" cy="28" r="2.6" fill="currentColor" />
    </Glyph>
  )
}

export function ContactIcon() {
  return (
    <Glyph>
      <path d="M7.2 10.4c0-1.3 1.1-2.4 2.4-2.4h13.2c1.3 0 2.4 1.1 2.4 2.4v8.2c0 1.3-1.1 2.4-2.4 2.4h-5.4l-4.8 4.2v-4.2H9.6c-1.3 0-2.4-1.1-2.4-2.4v-8.2z" />
      <path d="M18.6 16.8c0-1.2 1-2.2 2.2-2.2h12c1.2 0 2.2 1 2.2 2.2v7.4c0 1.2-1 2.2-2.2 2.2h-3.4v3.6l-4.2-3.6h-4.4c-1.2 0-2.2-1-2.2-2.2v-7.4z" />
    </Glyph>
  )
}
