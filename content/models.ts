import { unlockTrophy } from "@/components/trophies/trophies"

export type ModelIdle = "orbit" | "spin" | "look" | "bounce" | "breathe" | "sway" | "drift"

type ModelSwap = () => void
let modelSwap: ModelSwap | null = null

export function setModelSwap(handler: ModelSwap | null) {
  modelSwap = handler
}

export type ModelCredit = {
  title: string
  author: string
  sourceUrl?: string
  license: string
  licenseUrl?: string
}

export type ModelDef = {
  id: string
  idle: ModelIdle
  color?: string
  /** File in `public/`. `.obj` is recoloured. `.glb` keeps its own materials. */
  src?: string
  /** Multiplier on the fitted size. `1` matches the default. */
  scale?: number
  /** Runs when the mesh itself is clicked, not the empty space around it. */
  onClick?: () => void
  credit?: ModelCredit
}

export const trophyCup: ModelDef = {
  id: "trophy",
  src: "/models/trophy.glb",
  idle: "spin",
  scale: 1.2,
  credit: {
    title: "Trophy",
    author: "Urielgc",
    sourceUrl: "https://sketchfab.com/3d-models/trophy-cafed175700143669f1786dd04d84b6b",
    license: "Creative Commons Attribution",
    licenseUrl: "http://creativecommons.org/licenses/by/4.0/",
  },
}

export const retroMonitor: ModelDef = {
  id: "retro-monitor",
  src: "/models/face-screen.glb",
  idle: "look",
  scale: 1.0,
  onClick: () => {
    unlockTrophy("bsodTrophy")
    modelSwap?.()
  },
  credit: {
    title: "Retro Computer Monitor",
    author: "Griffin Keller",
    sourceUrl: "https://skfb.ly/6GISZ",
    license: "CC Attribution-NonCommercial-ShareAlike",
    licenseUrl: "http://creativecommons.org/licenses/by-nc-sa/4.0/",
  },
}

export const bsodMonitor: ModelDef = {
  id: "bsod-monitor",
  src: "/models/bsod.glb",
  idle: "look",
  scale: 1.0,
}

export const email: ModelDef = {
  id: "email",
  src: "/models/email.glb",
  idle: "sway",
  scale: 1.1,
  credit: {
    title: "3D icons / Email",
    author: "Sparrow",
    sourceUrl: "https://skfb.ly/6wtyp",
    license: "Creative Commons Attribution",
    licenseUrl: "http://creativecommons.org/licenses/by/4.0/",
  },
}

export const linkedin: ModelDef = {
  id: "linkedin",
  src: "/models/linkedin.glb",
  idle: "sway",
  scale: 1.1,
}

export const github: ModelDef = {
  id: "github",
  src: "/models/github.glb",
  idle: "sway",
  scale: 1.1,
}

export const boxingGloves: ModelDef = {
  id: "boxing-gloves",
  src: "/models/boxing_gloves.glb",
  idle: "drift",
  scale: 1.6,
  credit: {
    title: "Boxing gloves",
    author: "Nixak",
    sourceUrl: "https://skfb.ly/oZKOt",
    license: "Creative Commons Attribution",
    licenseUrl: "http://creativecommons.org/licenses/by/4.0/",
  },
}

export const emblem: ModelDef = {
  id: "emblem",
  src: "/models/usydemblem.glb",
  idle: "spin",
  scale: 1.3,
}

export const camonote: ModelDef = {
  id: "camonote",
  src: "/models/camonote.glb",
  idle: "look",
  scale: 1.2,
}

export const neuralNetwork: ModelDef = {
  id: "neural-network",
  src: "/models/neural_network_statue.glb",
  idle: "spin",
  scale: 1.8,
  credit: {
    title: "Neural Network Statue",
    author: "yanix",
    sourceUrl: "https://sketchfab.com/3d-models/neural-network-statue-48047d376e664ed18595395a6e60f100",
    license: "Creative Commons Attribution",
    licenseUrl: "http://creativecommons.org/licenses/by/4.0/",
  },
}


export const laptop: ModelDef = {
  id: "laptop",
  src: "/models/laptop.glb",
  idle: "bounce",
  scale: 1.4,
  credit: {
    title: "Laptop",
    author: "senthil123",
    sourceUrl: "https://skfb.ly/oVx9z",
    license: "Creative Commons Attribution",
    licenseUrl: "http://creativecommons.org/licenses/by/4.0/",
  },
}

export const kangaroo: ModelDef = {
  id: "kangaroo",
  src: "/models/kangaroo.glb",
  idle: "spin",
  scale: 1.5,
  credit: {
    title: "Kangaroo",
    author: "rinaskylark",
    sourceUrl: "https://skfb.ly/oTuLA",
    license: "Creative Commons Attribution",
    licenseUrl: "http://creativecommons.org/licenses/by/4.0/",
  },
}

export const settingsCog: ModelDef = {
  id: "settings-cog",
  src: "/models/gear.glb",
  idle: "spin",
  scale: 1.2,
}

export const chessPiece: ModelDef = {
  id: "chess-piece",
  src: "/models/chess_pawn.glb",
  idle: "bounce",
  scale: 1.3,
  credit: {
    title: "Chess Piece - King",
    author: "danielpaulse",
    sourceUrl: "https://sketchfab.com/3d-models/chess-piece-king-b3e64d44d32b4fb8916f4693460504c5",
    license: "Creative Commons Attribution-ShareAlike",
    licenseUrl: "http://creativecommons.org/licenses/by-sa/4.0/",
  },
}

export const cat: ModelDef = {
  id: "cat",
  src: "/models/cat.glb",
  idle: "look",
  scale: 1.3,
}

/** Every model the site can show. Add new ones here so their credits are listed. */
export const models: ModelDef[] = [
  retroMonitor,
  bsodMonitor,
  emblem,
  boxingGloves,
  camonote,
  neuralNetwork,
  chessPiece,
  trophyCup,
  email,
  github,
  linkedin,
  laptop,
  kangaroo,
  settingsCog,
  cat,
]
