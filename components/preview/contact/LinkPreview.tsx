"use client"

import type { PreviewProps } from "@/content/site"
import { PromptShell } from "@/components/preview/PromptShell"

export function LinkPreview({ close, item }: PreviewProps) {
  const url = item.href

  return (
    <PromptShell close={close}>
      <p className="text-sm">{url ? `Open ${item.label} in a new tab?` : `${item.label} has no link yet.`}</p>
      {url ? (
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
      ) : null}
    </PromptShell>
  )
}
