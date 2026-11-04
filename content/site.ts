import type { ModelDef } from "@/content/models"
import { aboutItems, contactItems, experienceItems, projectItems } from "@/content/items"

export const defaultItemColor = "#000"

export type XmbItem = {
  id: string
  label: string
  year?: string
  summary?: string
  tags?: string[]
  image?: string
  href?: string
  color?: string
  /** A model declared in `content/models.ts`. Omit it and the preview has no object. */
  model?: ModelDef
  activate?: (context: ItemActionContext) => void
}

export type ItemPatch = Partial<Omit<XmbItem, "id" | "activate">>

export type ItemActionContext = {
  item: XmbItem
  update: (patch: ItemPatch) => void
}

export type XmbColumn = {
  id: "about" | "projects" | "experience" | "contact"
  label: string
  items: XmbItem[]
}

export const columns: XmbColumn[] = [
  { id: "about", label: "About", items: aboutItems },
  { id: "projects", label: "Projects", items: projectItems },
  { id: "experience", label: "Experience", items: experienceItems },
  { id: "contact", label: "Contact", items: contactItems },
]

export type XmbLocation = {
  column: XmbColumn
  columnIndex: number
  item: XmbItem
  itemIndex: number
}

export function findLocation(slug?: string[]): XmbLocation | null {
  if (!slug || slug.length === 0) {
    const column = columns[0]
    return {
      column,
      columnIndex: 0,
      item: column.items[0],
      itemIndex: 0,
    }
  }

  if (slug.length > 2) return null

  const columnIndex = columns.findIndex((column) => column.id === slug[0])
  if (columnIndex < 0) return null

  const column = columns[columnIndex]
  if (!slug[1]) {
    return {
      column,
      columnIndex,
      item: column.items[0],
      itemIndex: 0,
    }
  }

  const itemIndex = column.items.findIndex((item) => item.id === slug[1])
  if (itemIndex < 0) return null

  return {
    column,
    columnIndex,
    item: column.items[itemIndex],
    itemIndex,
  }
}

export function pathFor(columnId: string, itemId: string, itemIndex: number) {
  if (columnId === "about" && itemIndex === 0) return "/"
  if (itemIndex === 0) return `/${columnId}`
  return `/${columnId}/${itemId}`
}
