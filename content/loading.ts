import { columns } from "@/content/site"
import type { ModelDef } from "@/content/models"

/** Flip this off to open the site immediately, with no loading screen. */
export const loadingScreen = true

/** The loading screen uses the same kicker and heading as the first item's clear preview. */
export function loadingCopy() {
  const item = columns[0]?.items[0]
  return {
    kicker: item?.year ?? "Loading",
    heading: item?.label ?? "Loading",
  }
}

/**
 * Draw every model in the preview canvas while the loading screen is up.
 * Ignored when `loadingScreen` is false.
 */
export const preloadModels = true

export function openingModelDefs() {
  const models: ModelDef[] = []
  const seen = new Set<string>()
  for (const column of columns) {
    for (const item of column.items) {
      const model = item.model
      if (!model?.src) continue
      const key = `${model.src}@${model.scale ?? 1}`
      if (seen.has(key)) continue
      seen.add(key)
      models.push(model)
    }
  }
  return models
}

export function openingImages() {
  const urls = new Set<string>()
  for (const column of columns) {
    for (const item of column.items) {
      if (item.image) urls.add(item.image)
    }
  }
  return [...urls]
}
