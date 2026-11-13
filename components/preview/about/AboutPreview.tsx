"use client"

import { useEffect } from "react"
import toast from "react-hot-toast"
import type { PreviewProps } from "@/content/site"
import { ClearPreview } from "@/components/preview/ClearPreview"
import { unlockTrophy } from "@/components/trophies/trophies"

async function downloadResume(href: string) {
  try {
    const response = await fetch(href)
    if (!response.ok) throw new Error()
    const blob = await response.blob()
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    const name = href.split("/").pop()
    const filename = name && name.length > 0 ? name : "download"
    link.href = url
    link.download = filename
    link.click()
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
    toast.success(`Downloaded ${filename}`)
  } catch {
    toast.error("Could not download the file")
  }
}

export function AboutPreview({ close, item }: PreviewProps) {
  const resume = item.resume
  useEffect(() => {
    unlockTrophy("aboutTrophy")
  }, [])

  return (
    <ClearPreview close={close}>
      {item.year ? <p className="xmb-kicker">{item.year}</p> : null}
      <h2 className="xmb-heading">{item.label}</h2>
      {item.summary ? <p className="mt-3 text-sm text-white/60">{item.summary}</p> : null}
      {item.image ? (
        <img src={item.image} alt="" className="mt-6 h-40 w-full max-w-md object-cover" />
      ) : null}
      {item.description ? (
        <p className="mt-4 max-w-md text-center text-lg leading-relaxed text-white/78">{item.description}</p>
      ) : null}
      {item.tags && item.tags.length > 0 ? (
        <p className="mt-4 text-sm text-white/50">{item.tags.join("   ")}</p>
      ) : null}
      {resume ? (
        <button type="button" className="xmb-button is-follow" onClick={() => void downloadResume(resume.href)}>
          <svg className="xmb-button-icon" viewBox="0 0 16 16" aria-hidden="true">
            <path
              fill="currentColor"
              d="M8 1.5a.75.75 0 0 1 .75.75v6.19l1.72-1.72a.75.75 0 1 1 1.06 1.06l-3 3a.75.75 0 0 1-1.06 0l-3-3a.75.75 0 1 1 1.06-1.06l1.72 1.72V2.25A.75.75 0 0 1 8 1.5ZM3 11.75a.75.75 0 0 1 .75.75v1h8.5v-1a.75.75 0 0 1 1.5 0v1.75a.75.75 0 0 1-.75.75h-10a.75.75 0 0 1-.75-.75V12.5a.75.75 0 0 1 .75-.75Z"
            />
          </svg>
          {resume.label}
        </button>
      ) : null}
      {item.summaryExtra}
    </ClearPreview>
  )
}
