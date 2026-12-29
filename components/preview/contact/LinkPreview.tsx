"use client"

import { ClosePreviewProvider, ItemLinksProvider } from "@/components/preview/contact/LinkButtons"
import { PromptShell } from "@/components/preview/PromptShell"
import type { PreviewProps } from "@/content/site"

export function LinkPreview({ close, item, column, summaryExtra }: PreviewProps) {
  const linkUrl = item.href ?? item.source

  return (
    <PromptShell close={close}>
      <ClosePreviewProvider close={close}>
        <ItemLinksProvider href={item.href} source={item.source}>
          <p className="xmb-kicker">{item.summary ?? item.year ?? column.label}</p>
          <h2 className="xmb-heading">{item.label}</h2>
          {item.description ? <p className="xmb-prose mt-3">{item.description}</p> : null}
          {item.image ? (
            // eslint-disable-next-line @next/next/no-img-element -- Item images have unknown dimensions.
            <img
              src={item.image}
              alt=""
              className="mx-auto mt-4 block h-auto max-h-72 max-w-full rounded-xl bg-white/20 p-1"
            />
          ) : null}
          {summaryExtra ? (
            <>
              {linkUrl ? <p className="xmb-quiet break-all">{linkUrl}</p> : null}
              {summaryExtra}
            </>
          ) : (
            <p className="xmb-quiet">No link available</p>
          )}
        </ItemLinksProvider>
      </ClosePreviewProvider>
    </PromptShell>
  )
}
