"use client"

import dynamic from "next/dynamic"
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react"
import { ItemLinksProvider } from "@/components/preview/contact/LinkButtons"
import { openingModelDefs } from "@/content/loading"
import type { XmbItem } from "@/content/site"

const PreviewShape = dynamic(
  () => import("@/components/xmb/PreviewShape").then((mod) => mod.PreviewShape),
  { ssr: false },
)

type DetailPanelProps = {
  item: XmbItem
  layout: "side" | "dock"
  leaving: boolean
  warm?: boolean
  onActivate?: () => void
  onModelsReady?: () => void
  onWarmStep?: (done: number) => void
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
      {item.image ? (
        <div className="my-5 w-full">
          {/* eslint-disable-next-line @next/next/no-img-element -- Mostly animated GIFs with unknown dimensions. */}
          <img src={item.image} alt="image preview" className="h-full rounded-xl bg-white/20 p-1" />
        </div>
      ) : null}
      <ItemLinksProvider href={item.href} source={item.source}>
        {item.summaryExtra}
      </ItemLinksProvider>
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
  warm,
  onModelsReady,
  onWarmStep,
}: {
  item: XmbItem
  leaving: boolean
  className: string
  warm: boolean
  onModelsReady?: () => void
  onWarmStep?: (done: number) => void
}) {
  const models = useMemo(() => (warm ? openingModelDefs() : []), [warm])
  const [cursor, setCursor] = useState(0)
  const [readyId, setReadyId] = useState<string | null>(null)
  const [held, setHeld] = useState(Boolean(item.model) || warm)
  const seen = useRef(new Set<string>())
  const told = useRef(false)
  const warming = warm && cursor < models.length
  const warmingRef = useRef(warming)
  const modelsRef = useRef(models)
  const cursorRef = useRef(cursor)
  const visible = Boolean(item.model)
  const display = warming ? models[cursor] : visible ? item.model : undefined
  const ready = !warming && visible && readyId === item.id

  if (!held && (item.model || warm)) setHeld(true)

  useLayoutEffect(() => {
    warmingRef.current = warming
    modelsRef.current = models
    cursorRef.current = cursor
  }, [warming, models, cursor])

  useEffect(() => {
    if (!warm) return
    onWarmStep?.(cursor)
  }, [warm, cursor, onWarmStep])

  useEffect(() => {
    if (!warm || cursor < models.length || told.current) return
    told.current = true
    onModelsReady?.()
  }, [warm, cursor, models.length, onModelsReady])

  const onReady = useCallback(() => {
    if (warmingRef.current) {
      const current = modelsRef.current[cursorRef.current]
      const key = `${current?.src ?? current?.id ?? ""}@${current?.scale ?? 1}`
      if (seen.current.has(key)) return
      seen.current.add(key)
      if (visible && cursorRef.current + 1 >= modelsRef.current.length) setReadyId(item.id)
      setCursor((value) => value + 1)
      return
    }
    setReadyId(item.id)
  }, [visible, item.id])

  if (!held) return null

  const shapeClass = `xmb-shape ${ready ? "is-ready" : ""} ${leaving && visible && !warming ? "is-leaving" : ""}`

  return (
    <div className={display ? `${shapeClass} ${className}` : `xmb-shape-hold ${className}`}>
      <PreviewShape model={display} onReady={onReady} />
    </div>
  )
}

function usePanelActivate(enabled: boolean, onActivate?: () => void) {
  const start = useRef<{ x: number; y: number } | null>(null)

  return {
    onPointerDown(event: { clientX: number; clientY: number }) {
      start.current = { x: event.clientX, y: event.clientY }
    },
    onClick(event: { clientX: number; clientY: number }) {
      if (!enabled || !onActivate) return
      const origin = start.current
      start.current = null
      if (origin && Math.hypot(event.clientX - origin.x, event.clientY - origin.y) > 6) return
      if (window.getSelection()?.toString()) return
      onActivate()
    },
  }
}

export function DetailPanel({
  item,
  layout,
  leaving,
  warm = false,
  onActivate,
  onModelsReady,
  onWarmStep,
}: DetailPanelProps) {
  const [shown, setShown] = useState(false)
  const canActivate = Boolean(item.activate) && !leaving
  const panelActivate = usePanelActivate(canActivate, onActivate)

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setShown(true))
    return () => window.cancelAnimationFrame(frame)
  }, [])

  const copyClass = `xmb-copy ${leaving ? "is-leaving" : shown ? "is-in" : ""} ${canActivate ? "is-action" : ""}`

  if (layout === "dock") {
    return (
      <aside
        className={`${leaving ? "is-leaving" : ""} absolute inset-x-0 bottom-0 z-20 border-t border-white/10 bg-black/80 px-5 py-4 backdrop-blur-md`}
      >
        <div className="flex items-center gap-4">
          <ModelSlot
            item={item}
            leaving={leaving}
            className="h-28 w-28 shrink-0"
            warm={warm}
            onModelsReady={onModelsReady}
            onWarmStep={onWarmStep}
          />
          <div
            className={`${copyClass} flex min-w-0 items-center gap-4`}
            onPointerDown={panelActivate.onPointerDown}
            onClick={panelActivate.onClick}
          >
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
      <ModelSlot
        item={item}
        leaving={leaving}
        className="mb-4 h-64 w-full"
        warm={warm}
        onModelsReady={onModelsReady}
        onWarmStep={onWarmStep}
      />
      <div
        className={`${copyClass} xmb-panel-body ${item.model ? "has-model" : ""} rounded-2xl border border-white/10 bg-black/65 p-5 shadow-2xl`}
        onPointerDown={panelActivate.onPointerDown}
        onClick={panelActivate.onClick}
      >
        <Meta item={item} />
      </div>
    </aside>
  )
}
