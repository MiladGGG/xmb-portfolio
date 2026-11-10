"use client"

import type { PreviewProps } from "@/content/site"
import { PromptShell } from "@/components/preview/PromptShell"

const url = "https://www.linkedin.com"

export function LinkedinPreview({ close }: PreviewProps) {
  return (
    <PromptShell close={close}>
      <p className="text-sm">Open my LinkedIn in a new tab?</p>
      <button
        type="button"
        autoFocus
        className="xmb-button is-follow"
        onClick={() => {
          window.open(url, "_blank", "noopener,noreferrer")
          close()
        }}
      >
        Open
      </button>
    </PromptShell>
  )
}
