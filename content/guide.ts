import { getTrophies } from "@/components/trophies/trophies"

export const guideLines = ["← → column", "↑ ↓ item", "Enter open"]

export const guideDismissLabel = "Dismiss navigation guide"

export function guideIsFinished() {
  return getTrophies().includes("arrowsTrophy")
}
