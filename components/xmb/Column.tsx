"use client"

import type { XmbColumn } from "@/content/site"

const SLOT = 122

function pulse() {
  try {
    navigator.vibrate?.(8)
  } catch {
    // Most desktop browsers have no vibration hardware.
  }
}

function Chevron({ direction }: { direction: "left" | "right" | "up" }) {
  const path =
    direction === "left"
      ? "M13.5 5.5 8 11l5.5 5.5"
      : direction === "right"
        ? "M8.5 5.5 14 11l-5.5 5.5"
        : "M5.5 13.5 11 8l5.5 5.5"

  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      <path
        d={path}
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

type ColumnProps = {
  column: XmbColumn
  active: boolean
  itemIndex: number
  pitch: number
  hasPrevious: boolean
  hasNext: boolean
  onFocusColumn: () => void
  onStepColumn: (direction: -1 | 1) => void
  onFocusItem: (index: number) => void
  onActivate: (index: number) => void
}

export function Column({
  column,
  active,
  itemIndex,
  pitch,
  hasPrevious,
  hasNext,
  onFocusColumn,
  onStepColumn,
  onFocusItem,
  onActivate,
}: ColumnProps) {
  const Icon = column.icon

  return (
    <div className={`xmb-title ${active ? "active" : ""}`} style={{ width: pitch }}>
      <div className="xmb-shift-up-slot">
        {active && itemIndex > 0 ? (
          <button
            type="button"
            className="xmb-shift xmb-shift-up"
            aria-label="Previous item"
            onClick={() => onFocusItem(itemIndex - 1)}
          >
            <Chevron direction="up" />
          </button>
        ) : null}
      </div>
      <button
        type="button"
        className="xmb-icon"
        aria-label={column.label}
        aria-current={active ? "true" : undefined}
        onClick={onFocusColumn}
        onPointerEnter={pulse}
      >
        <Icon />
      </button>
      {active && hasPrevious ? (
        <button
          type="button"
          className="xmb-shift xmb-shift-prev"
          aria-label="Previous column"
          onClick={() => onStepColumn(-1)}
        >
          <Chevron direction="left" />
        </button>
      ) : null}
      {active && hasNext ? (
        <button
          type="button"
          className="xmb-shift xmb-shift-next"
          aria-label="Next column"
          onClick={() => onStepColumn(1)}
        >
          <Chevron direction="right" />
        </button>
      ) : null}
      <p className="titletext">{column.label}</p>
      <div className="xmb-contents">
        <div
          role="listbox"
          aria-label={column.label}
          aria-activedescendant={active ? `${column.id}-${column.items[itemIndex]?.id}` : undefined}
          className="xmb-list"
          style={{ transform: `translateY(${-itemIndex * SLOT}px)` }}
        >
          {column.items.map((item, index) => {
            const selected = active && index === itemIndex
            const distance = index - itemIndex
            const Icon = item.icon
            return (
              <button
                key={item.id}
                id={`${column.id}-${item.id}`}
                type="button"
                role="option"
                aria-selected={selected}
                className={`xmb-item ${selected ? "is-selected" : ""} ${distance < 0 ? "is-above" : ""} ${item.summary ? "has-summary" : ""}`}
                style={{ height: SLOT }}
                onClick={() => {
                  if (!active) {
                    onFocusColumn()
                    return
                  }
                  if (!selected) {
                    onFocusItem(index)
                    return
                  }
                  onActivate(index)
                }}
                onPointerEnter={pulse}
              >
                <span className="mark">
                  <Icon />
                </span>
                <span className="copy">
                  <span className="label-row">
                    <span className="label">{item.label}</span>
                    {selected && item.activate ? <span className="xmb-key">ENTER ↵</span> : null}
                  </span>
                  {item.summary ? <span className="subtext">{item.summary}</span> : null}
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
