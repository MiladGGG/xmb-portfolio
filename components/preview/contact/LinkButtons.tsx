"use client"

import { createContext, useContext, type ReactNode } from "react"
import { CopyIcon } from "@/components/preview/CopyIcon"
import { OpenLinkIcon } from "@/components/preview/OpenLinkIcon"
import { copyText } from "@/content/actions"

const ClosePreviewContext = createContext<(() => void) | null>(null)
const ItemLinksContext = createContext<{ href?: string; source?: string }>({})

export function ClosePreviewProvider({
  close,
  children,
}: {
  close: () => void
  children: ReactNode
}) {
  return <ClosePreviewContext.Provider value={close}>{children}</ClosePreviewContext.Provider>
}

export function ItemLinksProvider({
  href,
  source,
  children,
}: {
  href?: string
  source?: string
  children: ReactNode
}) {
  return <ItemLinksContext.Provider value={{ href, source }}>{children}</ItemLinksContext.Provider>
}

export function LinkButtons({ copy = false }: { copy?: boolean | string }) {
  const close = useContext(ClosePreviewContext)
  const { href, source } = useContext(ItemLinksContext)
  const copyValue = typeof copy === "string" ? copy : copy ? (href ?? source) : undefined

  return (
    <div
      className="mt-6 flex flex-wrap gap-3"
      onPointerDown={(event) => event.stopPropagation()}
      onClick={(event) => event.stopPropagation()}
    >
      {href ? (
        <button
          type="button"
          autoFocus
          className="xmb-button"
          onClick={() => {
            window.open(href, "_blank", "noopener,noreferrer")
            close?.()
          }}
        >
          <OpenLinkIcon />
          Open in new tab
        </button>
      ) : null}
      {source ? (
        <a
          href={source}
          target="_blank"
          rel="noopener noreferrer"
          className="xmb-button is-source"
          onClick={() => close?.()}
        >
          <OpenLinkIcon />
          Open source
        </a>
      ) : null}
      {copyValue ? (
        <button type="button" className="xmb-button !bg-white/15 !text-white" onClick={copyText(copyValue)}>
          <CopyIcon />
          Copy to clipboard
        </button>
      ) : null}
    </div>
  )
}
