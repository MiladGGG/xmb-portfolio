"use client"

import { useCallback, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type RefObject } from "react"
import { Toaster } from "@/components/trophies/trophies"
import {
  columns,
  pathFor,
  titleFor,
  type ItemPatch,
  type PreviewComponent,
  type XmbColumn,
  type XmbItem,
} from "@/content/site"
import { SiteBackground } from "@/content/background"
import { loadingCopy, loadingScreen, openingImages, openingModelDefs, preloadModels } from "@/content/loading"
import { keySequences, onArrowKey } from "@/content/input"
import { bsodMonitor, setModelSwap } from "@/content/models"
import { grantStoredSettingTrophies, themeFrom, useSettings } from "@/content/settings"
import { SpeakerIcon } from "@/components/xmb/icons"
import { Clock } from "@/components/xmb/Clock"
import { Column } from "@/components/xmb/Column"
import { DetailPanel } from "@/components/xmb/DetailPanel"
import { UiHiddenProvider } from "@/components/xmb/ui-hidden"
import { getMuted, getServerMuted, setMuted, subscribeMuted } from "@/components/xmb/mute"
import { playConfirm, playMove } from "@/components/xmb/sounds"

const PITCH = 156

function PreviewFrame({
  preview,
  close,
  rootRef,
}: {
  preview: { Component: PreviewComponent; item: XmbItem; column: XmbColumn; leaving: boolean }
  close: () => void
  rootRef: RefObject<HTMLDivElement | null>
}) {
  const Preview = preview.Component
  return (
    <div
      ref={rootRef}
      className={`xmb-preview ${preview.leaving ? "is-leaving" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label="Preview"
      data-xmb-preview=""
    >
      <Preview close={close} item={preview.item} column={preview.column} />
    </div>
  )
}

function mergeItem(item: XmbItem, overrides: Record<string, ItemPatch>) {
  const patch = overrides[item.id]
  return patch ? { ...item, ...patch } : item
}

type XmbShellProps = {
  initialColumnIndex: number
  initialItemIndex: number
}

function useMediaQuery(query: string, fallback: boolean) {
  const [matches, setMatches] = useState(fallback)

  useLayoutEffect(() => {
    const media = window.matchMedia(query)
    const update = () => setMatches(media.matches)
    update()
    media.addEventListener("change", update)
    return () => media.removeEventListener("change", update)
  }, [query])

  return matches
}

export function XmbShell({ initialColumnIndex, initialItemIndex }: XmbShellProps) {
  const wide = useMediaQuery("(min-width: 1100px)", true)
  const [columnIndex, setColumnIndex] = useState(initialColumnIndex)
  const [itemIndex, setItemIndex] = useState(initialItemIndex)
  const [positions, setPositions] = useState<number[]>(() =>
    columns.map((_, index) => (index === initialColumnIndex ? initialItemIndex : 0)),
  )
  const [panel, setPanel] = useState<{ item: XmbItem; leaving: boolean } | null>(null)
  const [entered, setEntered] = useState(false)
  const [uiReady, setUiReady] = useState(!loadingScreen)
  const [backgroundReady, setBackgroundReady] = useState(!loadingScreen)
  const [modelsReady, setModelsReady] = useState(!loadingScreen)
  const [previewReady, setPreviewReady] = useState(!loadingScreen)
  const [imagesDone, setImagesDone] = useState(0)
  const [modelsDrawn, setModelsDrawn] = useState(0)
  const [loadingLeave, setLoadingLeave] = useState(false)
  const [loadingGone, setLoadingGone] = useState(!loadingScreen)
  const muted = useSyncExternalStore(subscribeMuted, getMuted, getServerMuted)
  const settings = useSettings()
  const theme = themeFrom(settings)
  const [settledColor, setSettledColor] = useState(false)

  const columnIndexRef = useRef(initialColumnIndex)
  const itemIndexRef = useRef(initialItemIndex)
  const memory = useRef<number[] | null>(null)
  const touch = useRef<{ x: number; y: number } | null>(null)
  const swallowed = useRef(false)
  const [overrides, setOverrides] = useState<Record<string, ItemPatch>>({})
  const overridesRef = useRef(overrides)
  const [preview, setPreview] = useState<{
    Component: PreviewComponent
    item: XmbItem
    column: XmbColumn
    leaving: boolean
  } | null>(null)
  const uiHidden = Boolean(preview && !preview.leaving)
  const depthRef = useRef(0.2)
  const [depthOfField, setDepthOfField] = useState(0.2)
  const previewRef = useRef<PreviewComponent | null>(null)
  const previewRoot = useRef<HTMLDivElement>(null)
  const sequenceSteps = useRef<number[]>([])
  const markModelsReady = useCallback(() => setModelsReady(true), [])
  const markWarmStep = useCallback((done: number) => setModelsDrawn(done), [])
  const warmModels = loadingScreen && preloadModels && !modelsReady
  const open = uiReady && backgroundReady && modelsReady
  const openRef = useRef(open)
  openRef.current = open

  if (memory.current === null) {
    memory.current = columns.map((_, index) =>
      index === initialColumnIndex ? initialItemIndex : 0,
    )
  }

  const column = columns[columnIndex]
  const sourceItem = column.items[itemIndex] ?? column.items[0]
  const item = mergeItem(sourceItem, overrides)
  const backdrop = item.color ?? theme.background
  const plate = settledColor ? backdrop : "#000"
  const anchor = wide ? "clamp(130px, 18vw, 280px)" : "22vw"
  const copy = loadingCopy()
  const imageTotal = openingImages().length
  const modelTotal = preloadModels ? openingModelDefs().length : 0
  const loadingTotal = 3 + imageTotal + modelTotal
  const loadingDone =
    (uiReady ? 1 : 0) +
    (backgroundReady ? 1 : 0) +
    (previewReady ? 1 : 0) +
    Math.min(imagesDone, imageTotal) +
    Math.min(modelsDrawn, modelTotal)
  const percent = Math.min(100, Math.round((loadingDone / loadingTotal) * 100))

  if (panel && panel.item.id !== sourceItem.id && !panel.leaving) {
    setPanel({ item: panel.item, leaving: true })
  }

  useEffect(() => {
    const canvas = document.createElement("canvas")
    canvas.width = 8
    canvas.height = 8
    const gl = canvas.getContext("webgl2", { alpha: true }) ?? canvas.getContext("webgl", { alpha: true })
    gl?.clear(gl.COLOR_BUFFER_BIT)
    return () => {
      gl?.getExtension("WEBGL_lose_context")?.loseContext()
    }
  }, [])

  useEffect(() => {
    if (!loadingScreen) return
    const frame = window.requestAnimationFrame(() => setUiReady(true))
    let cancelled = false
    const images = openingImages()
    let pending = 1 + images.length
    const step = () => {
      pending -= 1
      if (!cancelled && pending === 0 && !preloadModels) setModelsReady(true)
    }
    const timer = window.setTimeout(() => {
      if (cancelled) return
      setUiReady(true)
      setBackgroundReady(true)
      setModelsReady(true)
    }, preloadModels ? 30000 : 12000)
    const settlePreview = () => {
      if (!cancelled) setPreviewReady(true)
      step()
    }
    const settleImage = () => {
      if (!cancelled) setImagesDone((count) => count + 1)
      step()
    }
    void import("@/components/xmb/PreviewShape").then(settlePreview, settlePreview)
    for (const url of images) {
      void fetch(url)
        .then((response) => (response.ok ? response.arrayBuffer() : undefined))
        .then(settleImage, settleImage)
    }
    return () => {
      cancelled = true
      window.cancelAnimationFrame(frame)
      window.clearTimeout(timer)
    }
  }, [])

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setSettledColor(true))
    return () => window.cancelAnimationFrame(frame)
  }, [])

  useEffect(() => {
    if (!open) return
    const frame = window.requestAnimationFrame(() => setEntered(true))
    return () => window.cancelAnimationFrame(frame)
  }, [open])

  useEffect(() => {
    if (!loadingScreen || !open) return
    setLoadingLeave(true)
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setLoadingGone(true)
  }, [open])

  useEffect(() => {
    if (!loadingScreen || settings.background) return
    setBackgroundReady(true)
  }, [settings.background])

  useEffect(() => {
    const to = uiHidden ? 1 : 0.2
    const from = depthRef.current
    if (from === to) return
    const start = performance.now()
    let frame = 0
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / 320)
      const value = from + (to - from) * (1 - (1 - t) ** 2)
      depthRef.current = value
      setDepthOfField(value)
      if (t < 1) frame = window.requestAnimationFrame(tick)
    }
    frame = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(frame)
  }, [uiHidden])

  useEffect(() => {
    const next = mergeItem(sourceItem, overridesRef.current)
    const timer = window.setTimeout(() => {
      setPanel({ item: next, leaving: false })
    }, 150)
    return () => window.clearTimeout(timer)
  }, [sourceItem])

  useEffect(() => {
    setPanel((current) => {
      if (!current || current.leaving || current.item.id !== sourceItem.id) return current
      return { item: mergeItem(sourceItem, overrides), leaving: false }
    })
  }, [overrides, sourceItem])

  useEffect(() => {
    if (!preview?.leaving) return
    const timer = window.setTimeout(() => {
      previewRef.current = null
      setPreview((current) => (current?.leaving ? null : current))
    }, 180)
    return () => window.clearTimeout(timer)
  }, [preview])

  useEffect(() => {
    if (!preview || preview.leaving) return
    const frame = window.requestAnimationFrame(() => {
      previewRoot.current?.querySelector<HTMLElement>("[data-preview-close]")?.focus()
    })
    return () => window.cancelAnimationFrame(frame)
  }, [preview])

  useEffect(() => {
    const source = columns[columnIndex].items[itemIndex]
    if (!source) return
    const current = mergeItem(source, overrides)
    const path = pathFor(columns[columnIndex].id, current.id, itemIndex)
    if (window.location.pathname !== path) {
      window.history.replaceState(null, "", path)
    }
    document.title = titleFor(current.label)
  }, [columnIndex, itemIndex, overrides])

  const focusColumn = useCallback((next: number) => {
    const current = columnIndexRef.current
    if (next === current || next < 0 || next >= columns.length || !memory.current) return
    memory.current[current] = itemIndexRef.current
    const restored = memory.current[next] ?? 0
    columnIndexRef.current = next
    itemIndexRef.current = restored
    setPositions(memory.current.slice())
    setColumnIndex(next)
    setItemIndex(restored)
    playMove(getMuted())
  }, [])

  const focusItem = useCallback((next: number) => {
    const items = columns[columnIndexRef.current].items
    if (next < 0 || next >= items.length || next === itemIndexRef.current || !memory.current) {
      return
    }
    itemIndexRef.current = next
    memory.current[columnIndexRef.current] = next
    setPositions(memory.current.slice())
    setItemIndex(next)
    playMove(getMuted())
  }, [])

  const updateItem = useCallback((id: string, patch: ItemPatch) => {
    const next = {
      ...overridesRef.current,
      [id]: { ...overridesRef.current[id], ...patch },
    }
    overridesRef.current = next
    setOverrides(next)
  }, [])

  useEffect(() => {
    setModelSwap(() => updateItem("intro", { model: bsodMonitor }))
    return () => setModelSwap(null)
  }, [updateItem])

  const present = useCallback((component: PreviewComponent, item: XmbItem) => {
    const column = columns[columnIndexRef.current]
    if (!column) return
    previewRef.current = component
    setPreview({ Component: component, item, column, leaving: false })
  }, [])

  const closePreview = useCallback(() => {
    setPreview((current) => (current && !current.leaving ? { ...current, leaving: true } : current))
  }, [])

  const activate = useCallback((index = itemIndexRef.current) => {
    const source = columns[columnIndexRef.current]?.items[index]
    if (!source?.activate) return
    const current = mergeItem(source, overridesRef.current)
    current.activate?.({
      item: current,
      update: (patch) => updateItem(source.id, patch),
      present,
    })
  }, [present, updateItem])

  const toggleMute = useCallback(() => {
    const next = !getMuted()
    setMuted(next)
    if (!next) playConfirm(false)
  }, [])

  useEffect(() => {
    grantStoredSettingTrophies()
  }, [])

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (!openRef.current) return
      const target = event.target instanceof Element ? event.target : null
      if (!target?.closest("input, textarea") && !event.metaKey && !event.ctrlKey && !event.altKey) {
        const key = event.key.length === 1 ? event.key.toLowerCase() : event.key
        const steps = sequenceSteps.current
        keySequences.forEach((sequence, index) => {
          const step = steps[index] ?? 0
          const next = key === sequence.keys[step] ? step + 1 : key === sequence.keys[0] ? 1 : 0
          steps[index] = next === sequence.keys.length ? 0 : next
          if (next === sequence.keys.length) sequence.onComplete()
        })
      }
      if (previewRef.current) {
        if (event.key === "Escape") {
          event.preventDefault()
          closePreview()
        }
        return
      }
      if (target?.closest("input, textarea")) return
      if (event.metaKey || event.ctrlKey || event.altKey) return
      const onControl = Boolean(target?.closest("a, header button"))

      if (event.key === "ArrowLeft") {
        event.preventDefault()
        onArrowKey()
        focusColumn(columnIndexRef.current - 1)
      } else if (event.key === "ArrowRight") {
        event.preventDefault()
        onArrowKey()
        focusColumn(columnIndexRef.current + 1)
      } else if (event.key === "ArrowUp") {
        event.preventDefault()
        onArrowKey()
        focusItem(itemIndexRef.current - 1)
      } else if (event.key === "ArrowDown") {
        event.preventDefault()
        onArrowKey()
        focusItem(itemIndexRef.current + 1)
      } else if (event.key === "Enter" && !onControl) {
        event.preventDefault()
        activate()
      } else if ((event.key === "m" || event.key === "M") && !onControl) {
        toggleMute()
      }
    }

    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [activate, closePreview, focusColumn, focusItem, toggleMute])

  useEffect(() => {
    const wheel = { x: 0, y: 0, lock: 0 }

    function onWheel(event: WheelEvent) {
      if (!openRef.current) return
      if (previewRef.current) return
      if (event.ctrlKey || event.metaKey) return
      const target = event.target instanceof Element ? event.target : null
      if (target?.closest("input, textarea")) return
      const scroller = target?.closest(".xmb-panel-body")
      if (scroller instanceof HTMLElement && scroller.scrollHeight > scroller.clientHeight + 1) return
      event.preventDefault()

      const now = performance.now()
      if (now < wheel.lock) return

      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1
      wheel.x += event.deltaX * unit
      wheel.y += event.deltaY * unit
      const absX = Math.abs(wheel.x)
      const absY = Math.abs(wheel.y)
      if (Math.max(absX, absY) < 40) return

      const horizontal = absX > absY
      const direction = (horizontal ? wheel.x : wheel.y) > 0 ? 1 : -1
      wheel.x = 0
      wheel.y = 0
      wheel.lock = now + 180
      if (horizontal) focusColumn(columnIndexRef.current + direction)
      else focusItem(itemIndexRef.current + direction)
    }

    window.addEventListener("wheel", onWheel, { passive: false })
    return () => window.removeEventListener("wheel", onWheel)
  }, [focusColumn, focusItem])

  return (
    <div
      className="relative h-dvh overflow-hidden select-none"
      style={{ ["--xmb-item" as string]: theme.item, ["--xmb-text" as string]: theme.text }}
      onTouchStart={(event) => {
        if (!openRef.current || previewRef.current) return
        const point = event.changedTouches[0]
        touch.current = { x: point.clientX, y: point.clientY }
      }}
      onTouchEnd={(event) => {
        if (!openRef.current || previewRef.current) return
        if (!touch.current) return
        const point = event.changedTouches[0]
        const dx = point.clientX - touch.current.x
        const dy = point.clientY - touch.current.y
        touch.current = null
        if (Math.max(Math.abs(dx), Math.abs(dy)) < 42) return
        swallowed.current = true
        if (Math.abs(dx) > Math.abs(dy)) {
          focusColumn(columnIndexRef.current + (dx < 0 ? 1 : -1))
        } else {
          focusItem(itemIndexRef.current + (dy < 0 ? 1 : -1))
        }
      }}
      onClickCapture={(event) => {
        if (!swallowed.current) return
        swallowed.current = false
        event.preventDefault()
        event.stopPropagation()
      }}
    >
      <UiHiddenProvider hidden={uiHidden}>
      <div
        className={`xmb-world ${preview ? "is-paused" : ""} ${uiHidden ? "is-clear" : ""}`}
        inert={preview || !open ? true : undefined}
      >
      <div className="xmb-backdrop absolute inset-0" style={{ backgroundColor: plate }} />
      {settings.background ? (
        <SiteBackground
          color={backdrop}
          depthOfField={depthOfField}
          introHold={loadingScreen && !open}
          onReady={() => setBackgroundReady(true)}
        />
      ) : null}

      <header className="absolute top-6 right-7 z-30 flex items-start gap-4">
        <button
          type="button"
          aria-pressed={muted}
          aria-label={muted ? "Unmute interface sounds" : "Mute interface sounds"}
          onClick={toggleMute}
          className="xmb-text-dim mt-1 cursor-pointer"
        >
          <SpeakerIcon muted={muted} />
        </button>
        <Clock />
      </header>

      <p className="sr-only" aria-live="polite">
        {column.label}, {item.label}
      </p>

      <div className={`xmb-menu ${entered ? "is-in" : ""}`}>
        <div
          className="xmb-main"
          style={{
            transform: `translateX(calc(${anchor} - ${columnIndex * PITCH}px - ${PITCH / 2}px))`,
          }}
        >
          {columns.map((entry, index) => (
            <Column
              key={entry.id}
              column={{ ...entry, items: entry.items.map((entryItem) => mergeItem(entryItem, overrides)) }}
              active={index === columnIndex}
              itemIndex={positions[index] ?? 0}
              pitch={PITCH}
              hasPrevious={index > 0}
              hasNext={index < columns.length - 1}
              onFocusColumn={() => focusColumn(index)}
              onStepColumn={(direction) => focusColumn(index + direction)}
              onFocusItem={focusItem}
              onActivate={activate}
            />
          ))}
        </div>
      </div>

      {(open || warmModels) && panel ? (
        <DetailPanel
          item={panel.item}
          layout={wide ? "side" : "dock"}
          leaving={panel.leaving}
          warm={warmModels}
          onActivate={panel.item.activate ? () => activate() : undefined}
          onModelsReady={markModelsReady}
          onWarmStep={markWarmStep}
        />
      ) : null}
      </div>
      </UiHiddenProvider>

      {loadingScreen && !loadingGone ? (
        <div
          className={`xmb-loading ${loadingLeave ? "animate-custom-leave" : ""}`}
          style={{ backgroundColor: plate, pointerEvents: loadingLeave ? "none" : undefined }}
          role="status"
          aria-live="polite"
          onAnimationEnd={(event) => {
            if (event.target === event.currentTarget) setLoadingGone(true)
          }}
        >
          <div className="absolute top-6 right-7">
            <Clock />
          </div>
          <div className="xmb-clear-rule is-top" />
          <div className="xmb-clear-column">
            <p className="xmb-kicker">{copy.kicker}</p>
            <h2 className="xmb-heading">{copy.heading}</h2>
            <div className="xmb-loading-bar" aria-hidden="true">
              <span style={{ width: `${percent}%` }} />
            </div>
            <p className="xmb-quiet">{percent}%</p>
          </div>
          <p className="xmb-loading-hint xmb-text-faint">{copy.hint}</p>
          <div className="xmb-clear-rule is-bottom" />
        </div>
      ) : null}

      {preview ? (
        <PreviewFrame
          rootRef={previewRoot}
          preview={preview}
          close={closePreview}
        />
      ) : null}

      <Toaster position="top-center" containerStyle={{ zIndex: 100000 }} gutter={12} />
    </div>
  )
}

