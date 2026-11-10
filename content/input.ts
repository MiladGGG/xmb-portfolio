import { unlockTrophy } from "@/components/trophies/trophies"

export type KeySequence = {
  keys: string[]
  onComplete: () => void
}

export const keySequences: KeySequence[] = [
  {
    keys: ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"],
    onComplete: () => unlockTrophy("konamiTrophy"),
  },
]

export function onArrowKey() {
  unlockTrophy("arrowsTrophy")
}
