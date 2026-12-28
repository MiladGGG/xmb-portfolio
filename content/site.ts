import type { ComponentType, ReactNode } from "react"
import type { ModelDef } from "@/content/models"
import { AboutIcon, ContactIcon, FunIcon, ProjectsIcon, SystemIcon } from "@/content/icons"
import { aboutItems, contactItems, funItems, projectItems, systemItems } from "@/content/items"

/** Browser tab title, and the suffix after an item name. */
export const siteTitle = "Milad"

export function titleFor(label: string) {
  return label === siteTitle ? siteTitle : `${label} - ${siteTitle}`
}

/** Default description in the page metadata. */
export const siteDescription = "Full-Stack developer portfolio in a unique XMB style."

export const defaultItemColor = "#000"

export type XmbItem = {
  id: string
  label: string
  year?: string
  /** Short line under the name in the column. */
  summary?: string
  /** Longer copy in the side panel. */
  description?: string
  /** Rendered after the description in the side panel. Style it yourself. */
  summaryExtra?: ReactNode
  tags?: string[]
  image?: string
  color?: string
  /** Opened by link and project previews. */
  href?: string
  /** Source repository, shown beside `href` on a project preview. */
  source?: string
  /** Download offered by the about preview. Omit it to hide the button. */
  resume?: { href: string; label: string }
  /** A model declared in `content/models.ts`. Omit it and the preview has no object. */
  model?: ModelDef
  /** Icon shown beside the item in the column. */
  icon: ComponentType
  activate?: (context: ItemActionContext) => void
}

export type ItemPatch = Partial<Omit<XmbItem, "id" | "activate">>

export type PreviewProps = {
  close: () => void
  item: XmbItem
  column: XmbColumn
}

export type PreviewComponent = ComponentType<PreviewProps>

export type ItemActionContext = {
  item: XmbItem
  update: (patch: ItemPatch) => void
  present: (preview: PreviewComponent, item: XmbItem) => void
}

export type XmbColumn = {
  id: string
  label: string
  icon: ComponentType
  items: XmbItem[]
}

export const columns: XmbColumn[] = [
  { id: "about", label: "About", icon: AboutIcon, items: aboutItems },
  { id: "projects", label: "Projects", icon: ProjectsIcon, items: projectItems },
  { id: "contact", label: "Contact", icon: ContactIcon, items: contactItems },
  { id: "fun", label: "Fun", icon: FunIcon, items: funItems },
  { id: "system", label: "System", icon: SystemIcon, items: systemItems },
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
  if (columnId === columns[0]?.id && itemIndex === 0) return "/"
  if (itemIndex === 0) return `/${columnId}`
  return `/${columnId}/${itemId}`
}
