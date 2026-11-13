import { chessElo } from "@/content/chess"

export type TrophyId =
  | "aboutTrophy"
  | "arrowsTrophy"
  | "foundTrophy"
  | "themeTrophy"
  | "slowTrophy"
  | "counterTrophy"
  | "konamiTrophy"
  | "chessTrophy"
  | "platinumTrophy"

export type Trophy = {
  id: TrophyId
  rank: string
  name: string
  detail: string
  emoji: string
}

export const trophies: Trophy[] = [
  {
    id: "aboutTrophy",
    rank: "Bronze",
    name: "Read about me",
    detail: "Opened the introduction.",
    emoji: "🥉",
  },
  {
    id: "arrowsTrophy",
    rank: "Bronze",
    name: "Used the arrows",
    detail: "Moved through the menu with the arrow keys.",
    emoji: "🥉",
  },
  {
    id: "foundTrophy",
    rank: "Silver",
    name: "Found the trophies",
    detail: "Opened the trophy list.",
    emoji: "🥈",
  },
  {
    id: "themeTrophy",
    rank: "Silver",
    name: "Changed the theme",
    detail: "Picked a new set of colours.",
    emoji: "🥈",
  },
  {
    id: "slowTrophy",
    rank: "Silver",
    name: "Used retro mode",
    detail: "Turned on retro mode.",
    emoji: "🥈",
  },
  {
    id: "counterTrophy",
    rank: "Gold",
    name: "Counted to 10",
    detail: "The counter reached 10.",
    emoji: "🥇",
  },
  {
    id: "konamiTrophy",
    rank: "Gold",
    name: "Konami code",
    detail: "Up, up, down, down, left, right, left, right, B, A.",
    emoji: "🥇",
  },
  {
    id: "chessTrophy",
    rank: "Gold",
    name: "Won at chess",
    detail: `Checkmated the ${chessElo}-rated opponent.`,
    emoji: "🥇",
  },
  {
    id: "platinumTrophy",
    rank: "Platinum",
    name: "All of them",
    detail: "Every other trophy is unlocked.",
    emoji: "🏆",
  },
]
