"use client"

import dynamic from "next/dynamic"
import { useEffect, useState } from "react"
import type { XmbItem } from "@/content/site"

const PreviewShape = dynamic(
  () => import("@/components/xmb/PreviewShape").then((mod) => mod.PreviewShape),
  { ssr: false },
)

type DetailPanelProps = {
  item: XmbItem
  layout: "side" | "dock"
  leaving: boolean
}

function ItemImage({ item }: { item: XmbItem }) {
  if (!item.image) return null
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={item.image} alt="" className="h-full w-full object-cover" />
  )
}

function Meta({ item }: { item: XmbItem }) {
  return (
    <>
      {item.year ? (
        <p className="xmb-text-faint text-[11px] tracking-[0.18em] uppercase">{item.year}</p>
      ) : null}
      <h2 className="xmb-text mt-1 text-[28px] font-light leading-none">{item.label}</h2>
      {item.description ? (
        <p className="xmb-text-dim mt-3 text-sm leading-relaxed font-light">{item.description}</p>
      ) : null}
      {item.summaryExtra}
      {item.tags && item.tags.length > 0 ? (
        <p className="xmb-text-faint mt-4 text-[11px] tracking-[0.16em] uppercase">
          {item.tags.join("   ")}
        </p>
      ) : null}
    </>
  )
}

function ModelSlot({
  item,
  leaving,
  className,
}: {
  item: XmbItem
  leaving: boolean
  className: string
}) {
  const [readyId, setReadyId] = useState<string | null>(null)
  const [held, setHeld] = useState(Boolean(item.model))
  const visible = Boolean(item.model)
  const ready = visible && readyId === item.id

  useEffect(() => {
    if (item.model) setHeld(true)
  }, [item.model])

  if (!held) return null

  const shapeClass = `xmb-shape ${ready ? "is-ready" : ""} ${leaving && visible ? "is-leaving" : ""}`

  return (
    <div className={visible ? `${shapeClass} ${className}` : `xmb-shape-hold ${className}`}>
      <PreviewShape model={visible ? item.model : undefined} onReady={() => setReadyId(item.id)} />
    </div>
  )
}

export function DetailPanel({ item, layout, leaving }: DetailPanelProps) {
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setShown(true))
    return () => window.cancelAnimationFrame(frame)
  }, [])

  const copyClass = `xmb-copy ${leaving ? "is-leaving" : shown ? "is-in" : ""}`

  if (layout === "dock") {
    return (
      <aside
        className={`${leaving ? "is-leaving" : ""} absolute inset-x-0 bottom-0 z-20 border-t border-white/10 bg-black/80 px-5 py-4 backdrop-blur-md`}
      >
        <div className="flex items-center gap-4">
          <ModelSlot item={item} leaving={leaving} className="h-28 w-28 shrink-0" />
          <div className={`${copyClass} flex min-w-0 items-center gap-4`}>
            {item.image ? (
              <div className="h-16 w-24 shrink-0 overflow-hidden">
                <ItemImage item={item} />
              </div>
            ) : null}
            <div className="min-w-0">
              {item.year ? (
                <p className="xmb-text-faint text-[10px] tracking-[0.16em] uppercase">{item.year}</p>
              ) : null}
              <h2 className="xmb-text truncate text-lg font-light">{item.label}</h2>
              {item.description ? (
                <p className="xmb-text-dim line-clamp-2 text-sm font-light">{item.description}</p>
              ) : null}
            </div>
          </div>
        </div>
      </aside>
    )
  }

  return (
    <aside
      className={`${leaving ? "is-leaving" : ""} absolute right-[4vw] z-20 w-[min(420px,36vw)] ${item.model ? "top-32" : "top-[22vh]"}`}
    >
      <ModelSlot item={item} leaving={leaving} className="mb-4 h-64 w-full" />
      <div className={`${copyClass} xmb-panel-body ${item.model ? "has-model" : ""}`}>
        {item.image ? (
          <div className="mb-5 aspect-[16/10] w-full overflow-hidden">
            <ItemImage item={item} />
          </div>
        ) : null}
        <Meta item={item} />
      </div>
    </aside>
  )
}
