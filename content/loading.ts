import { columns } from "@/content/site"
import { models as registeredModels, type ModelDef } from "@/content/models"

/** Flip this off to open the site immediately, with no loading screen. */
export const loadingScreen = true

/** The loading screen uses the same kicker and heading as the first item's clear preview. */
export function loadingCopy() {
  const item = columns[0]?.items[0]
  return {
    kicker: item?.year ?? "Loading",
    heading: item?.label ?? "Loading",
    hint: "Loading the 3D models for this experience. If things feel slow, try turning on Retro mode in Settings.",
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
  const add = (model?: ModelDef) => {
    if (!model?.src) return
    const key = `${model.src}@${model.scale ?? 1}`
    if (seen.has(key)) return
    seen.add(key)
    models.push(model)
  }
  for (const column of columns) {
    for (const item of column.items) add(item.model)
  }
  for (const model of registeredModels) add(model)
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
