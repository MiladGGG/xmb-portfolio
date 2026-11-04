"use client"

import { useCallback, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react"
import { columns, defaultItemColor, pathFor, type ItemPatch, type XmbItem } from "@/content/site"
import { SpeakerIcon } from "@/components/xmb/icons"
import { Clock } from "@/components/xmb/Clock"
import { Column } from "@/components/xmb/Column"
import { DetailPanel } from "@/components/xmb/DetailPanel"
import { getMuted, getServerMuted, setMuted, subscribeMuted } from "@/components/xmb/mute"
import { playConfirm, playMove } from "@/components/xmb/sounds"

const PITCH = 156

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
  const muted = useSyncExternalStore(subscribeMuted, getMuted, getServerMuted)

  const columnIndexRef = useRef(initialColumnIndex)
  const itemIndexRef = useRef(initialItemIndex)
  const memory = useRef<number[] | null>(null)
  const touch = useRef<{ x: number; y: number } | null>(null)
  const swallowed = useRef(false)
  const [overrides, setOverrides] = useState<Record<string, ItemPatch>>({})
  const overridesRef = useRef(overrides)

  if (memory.current === null) {
    memory.current = columns.map((_, index) =>
      index === initialColumnIndex ? initialItemIndex : 0,
    )
  }

  const column = columns[columnIndex]
  const sourceItem = column.items[itemIndex] ?? column.items[0]
  const item = mergeItem(sourceItem, overrides)
  const anchor = wide ? "28vw" : "22vw"

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setEntered(true))
    return () => window.cancelAnimationFrame(frame)
  }, [])

  useEffect(() => {
    const next = mergeItem(sourceItem, overridesRef.current)
    const timer = window.setTimeout(() => {
      setPanel({ item: next, leaving: false })
    }, 1000)
    return () => window.clearTimeout(timer)
  }, [sourceItem])

  useEffect(() => {
    if (!panel?.leaving) return
    const timer = window.setTimeout(() => {
      setPanel((current) => (current?.leaving ? null : current))
    }, 120)
    return () => window.clearTimeout(timer)
  }, [panel])

  useEffect(() => {
    const source = columns[columnIndex].items[itemIndex]
    if (!source) return
    const current = mergeItem(source, overrides)
    const path = pathFor(columns[columnIndex].id, current.id, itemIndex)
    if (window.location.pathname !== path) {
      window.history.replaceState(null, "", path)
    }
    document.title = `${current.label} — Portfolio`
  }, [columnIndex, itemIndex, overrides])

  const dismissPreview = useCallback(() => {
    setPanel((current) => (current && !current.leaving ? { ...current, leaving: true } : current))
  }, [])

  const focusColumn = useCallback((next: number) => {
    const current = columnIndexRef.current
    if (next === current || next < 0 || next >= columns.length || !memory.current) return
    dismissPreview()
    memory.current[current] = itemIndexRef.current
    const restored = memory.current[next] ?? 0
    columnIndexRef.current = next
    itemIndexRef.current = restored
    setPositions(memory.current.slice())
    setColumnIndex(next)
    setItemIndex(restored)
    playMove(getMuted())
  }, [dismissPreview])

  const focusItem = useCallback((next: number) => {
    const items = columns[columnIndexRef.current].items
    if (next < 0 || next >= items.length || next === itemIndexRef.current || !memory.current) {
      return
    }
    dismissPreview()
    itemIndexRef.current = next
    memory.current[columnIndexRef.current] = next
    setPositions(memory.current.slice())
    setItemIndex(next)
    playMove(getMuted())
  }, [dismissPreview])

  const updateItem = useCallback((id: string, patch: ItemPatch) => {
    const next = {
      ...overridesRef.current,
      [id]: { ...overridesRef.current[id], ...patch },
    }
    overridesRef.current = next
    setOverrides(next)
  }, [])

  const activate = useCallback((index = itemIndexRef.current) => {
    const source = columns[columnIndexRef.current]?.items[index]
    if (!source?.activate) return
    const current = mergeItem(source, overridesRef.current)
    current.activate?.({
      item: current,
      update: (patch) => updateItem(source.id, patch),
    })
  }, [updateItem])

  const toggleMute = useCallback(() => {
    const next = !getMuted()
    setMuted(next)
    if (!next) playConfirm(false)
  }, [])

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      const target = event.target instanceof Element ? event.target : null
      if (target?.closest("input, textarea")) return
      if (event.metaKey || event.ctrlKey || event.altKey) return
      const onControl = Boolean(target?.closest("a, header button"))

      if (event.key === "ArrowLeft") {
        event.preventDefault()
        focusColumn(columnIndexRef.current - 1)
      } else if (event.key === "ArrowRight") {
        event.preventDefault()
        focusColumn(columnIndexRef.current + 1)
      } else if (event.key === "ArrowUp") {
        event.preventDefault()
        focusItem(itemIndexRef.current - 1)
      } else if (event.key === "ArrowDown") {
        event.preventDefault()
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
  }, [activate, focusColumn, focusItem, toggleMute])

  useEffect(() => {
    const wheel = { x: 0, y: 0, lock: 0 }

    function onWheel(event: WheelEvent) {
      if (event.ctrlKey || event.metaKey) return
      const target = event.target instanceof Element ? event.target : null
      if (target?.closest("input, textarea")) return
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
      className="relative h-dvh overflow-hidden text-white select-none"
      onTouchStart={(event) => {
        const point = event.changedTouches[0]
        touch.current = { x: point.clientX, y: point.clientY }
      }}
      onTouchEnd={(event) => {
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
      <div className="xmb-backdrop absolute inset-0" style={{ backgroundColor: item.color ?? defaultItemColor }} />

      <header className="absolute top-6 right-7 z-30 flex items-start gap-4">
        <button
          type="button"
          aria-pressed={muted}
          aria-label={muted ? "Unmute interface sounds" : "Mute interface sounds"}
          onClick={toggleMute}
          className="mt-1 cursor-pointer text-white/80"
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
              onFocusColumn={() => focusColumn(index)}
              onFocusItem={focusItem}
              onActivate={activate}
            />
          ))}
        </div>
      </div>

      {panel ? (
        <DetailPanel item={panel.item} layout={wide ? "side" : "dock"} leaving={panel.leaving} />
      ) : null}
    </div>
  )
}

