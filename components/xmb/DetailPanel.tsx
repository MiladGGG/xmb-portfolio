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
        <p className="text-[11px] tracking-[0.18em] text-white/50 uppercase">{item.year}</p>
      ) : null}
      <h2 className="mt-1 text-[28px] font-light leading-none text-white">{item.label}</h2>
      {item.summary ? (
        <p className="mt-3 text-sm leading-relaxed font-light text-white/75">{item.summary}</p>
      ) : null}
      {item.tags && item.tags.length > 0 ? (
        <p className="mt-4 text-[11px] tracking-[0.16em] text-white/45 uppercase">
          {item.tags.join("   ")}
        </p>
      ) : null}
      {item.href ? (
        <a
          href={item.href}
          target={item.href.startsWith("http") ? "_blank" : undefined}
          rel={item.href.startsWith("http") ? "noreferrer" : undefined}
          className="mt-5 inline-flex text-sm text-white/85 underline decoration-white/30 underline-offset-4"
        >
          {item.href.startsWith("mailto:") ? "Write" : "Open"}
        </a>
      ) : null}
    </>
  )
}

export function DetailPanel({ item, layout, leaving }: DetailPanelProps) {
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setShown(true))
    return () => window.cancelAnimationFrame(frame)
  }, [])

  const copyClass = `xmb-copy ${leaving ? "is-leaving" : shown ? "is-in" : ""}`
  const shapeClass = `xmb-shape ${leaving ? "is-leaving" : ""}`

  if (layout === "dock") {
    return (
      <aside
        key={item.id}
        className={`${leaving ? "is-leaving" : ""} absolute inset-x-0 bottom-0 z-20 border-t border-white/10 bg-black/80 px-5 py-4 backdrop-blur-md`}
      >
        <div className="flex items-center gap-4">
          {item.model ? (
            <div className={`${shapeClass} h-28 w-28 shrink-0`}>
              <PreviewShape model={item.model} />
            </div>
          ) : null}
          <div className={`${copyClass} flex min-w-0 items-center gap-4`}>
            {item.image ? (
              <div className="h-16 w-24 shrink-0 overflow-hidden">
                <ItemImage item={item} />
              </div>
            ) : null}
            <div className="min-w-0">
              {item.year ? (
                <p className="text-[10px] tracking-[0.16em] text-white/50 uppercase">{item.year}</p>
              ) : null}
              <h2 className="truncate text-lg font-light text-white">{item.label}</h2>
              {item.summary ? (
                <p className="line-clamp-2 text-sm font-light text-white/70">{item.summary}</p>
              ) : null}
            </div>
          </div>
        </div>
      </aside>
    )
  }

  return (
    <aside
      key={item.id}
      className={`${leaving ? "is-leaving" : ""} absolute top-[22vh] right-[4vw] z-20 w-[min(420px,36vw)]`}
    >
      {item.model ? (
        <div className={`${shapeClass} mb-4 h-52 w-full`}>
          <PreviewShape model={item.model} />
        </div>
      ) : null}
      <div className={copyClass}>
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
