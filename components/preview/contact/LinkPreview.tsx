"use client"

import type { PreviewProps } from "@/content/site"
import { PromptShell } from "@/components/preview/PromptShell"
import { copyText } from "@/content/actions"

function PlaceholderIcon() {
  return (
    <svg className="xmb-button-icon" viewBox="0 0 16 16" aria-hidden="true">
      <rect x="2" y="2" width="12" height="12" rx="2" fill="currentColor" opacity="0.45" />
    </svg>
  )
}

export type LinkPreviewProps = PreviewProps & {
  link?: string | false
  source?: string | false
  copy?: string | false
}

export function LinkPreview({ close, item, column, link, source, copy }: LinkPreviewProps) {
  const linkUrl = link === false ? undefined : (link ?? item.href)
  const sourceUrl = source === false ? undefined : (source ?? item.source)
  const copyValue =
    copy === false ? undefined : (copy ?? (column.id === "projects" ? undefined : (linkUrl ?? sourceUrl)))
  const hasActions = Boolean(linkUrl || sourceUrl || copyValue)

  return (
    <PromptShell close={close}>
      <p className="xmb-kicker">{item.summary ?? item.year ?? column.label}</p>
      <h2 className="xmb-heading">{item.label}</h2>
      {item.description ? <p className="xmb-prose mt-3">{item.description}</p> : null}
      {hasActions ? (
        <>
          {linkUrl || sourceUrl ? (
            <p className="xmb-quiet break-all">{linkUrl ?? sourceUrl}</p>
          ) : null}
          <div className="mt-6 flex flex-wrap gap-3">
            {linkUrl ? (
              <button
                type="button"
                autoFocus
                className="xmb-button"
                onClick={() => {
                  window.open(linkUrl, "_blank", "noopener,noreferrer")
                  close()
                }}
              >
                <PlaceholderIcon />
                Open in new tab
              </button>
            ) : null}
            {sourceUrl ? (
              <a
                href={sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="xmb-button is-source"
                onClick={close}
              >
                <PlaceholderIcon />
                Open source
              </a>
            ) : null}
            {copyValue ? (
              <button
                type="button"
                className="xmb-button !bg-white/15 !text-white"
                onClick={copyText(copyValue)}
              >
                <PlaceholderIcon />
                Copy to clipboard
              </button>
            ) : null}
          </div>
        </>
      ) : (
        <p className="xmb-quiet">{item.label} has no link yet.</p>
      )}
    </PromptShell>
  )
}
