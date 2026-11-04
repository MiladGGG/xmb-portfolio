"use client"

import type { XmbColumn } from "@/content/site"
import { columnIcons, ItemIcon } from "@/components/xmb/icons"

const SLOT = 122

function pulse() {
  try {
    navigator.vibrate?.(8)
  } catch {
    // Most desktop browsers have no vibration hardware.
  }
}

type ColumnProps = {
  column: XmbColumn
  active: boolean
  itemIndex: number
  pitch: number
  onFocusColumn: () => void
  onFocusItem: (index: number) => void
  onActivate: (index: number) => void
}

export function Column({
  column,
  active,
  itemIndex,
  pitch,
  onFocusColumn,
  onFocusItem,
  onActivate,
}: ColumnProps) {
  const Icon = columnIcons[column.id]

  return (
    <div className={`xmb-title ${active ? "active" : ""}`} style={{ width: pitch }}>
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
            return (
              <button
                key={item.id}
                id={`${column.id}-${item.id}`}
                type="button"
                role="option"
                aria-selected={selected}
                className={`xmb-item ${selected ? "is-selected" : ""} ${distance < 0 ? "is-above" : ""}`}
                style={{ height: SLOT }}
                onClick={() => {
                  if (!active) {
                    onFocusColumn()
                    return
                  }
                  if (!selected) onFocusItem(index)
                  onActivate(index)
                }}
                onPointerEnter={pulse}
              >
                <span className="mark">
                  <ItemIcon />
                </span>
                <span className="copy">
                  <span className="label">{item.label}</span>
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
