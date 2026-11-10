import toast from "react-hot-toast"

export type ModelIdle = "orbit" | "spin" | "look" | "bounce" | "breathe" | "sway" | "drift"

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
  /** Primitive used when `src` is omitted. */
  shape?: "box"
  /** Runs when the mesh itself is clicked, not the empty space around it. */
  onClick?: () => void
  credit?: ModelCredit
}

export const orbitCube: ModelDef = {
  id: "orbit-cube",
  shape: "box",
  color: "#8eb6ff",
  idle: "orbit",
}

export const spinCube: ModelDef = {
  id: "spin-cube",
  shape: "box",
  color: "#f0a35e",
  idle: "spin",
}

export const lookCube: ModelDef = {
  id: "look-cube",
  shape: "box",
  color: "#7dcea0",
  idle: "look",
}

export const bounceCube: ModelDef = {
  id: "bounce-cube",
  shape: "box",
  color: "#d7a1e0",
  idle: "bounce",
}

export const breatheCube: ModelDef = {
  id: "breathe-cube",
  shape: "box",
  color: "#f2d36b",
  idle: "breathe",
}

export const swayCube: ModelDef = {
  id: "sway-cube",
  shape: "box",
  color: "#f07a7a",
  idle: "sway",
}

export const driftCube: ModelDef = {
  id: "drift-cube",
  shape: "box",
  color: "#7ec8e3",
  idle: "drift",
}

export const trophyCup: ModelDef = {
  id: "trophy",
  src: "/models/trophy.glb",
  idle: "spin",
  scale: 1.2,
  credit: {
    title: "[Low Poly] Playstation Trophy",
    author: "Eudes Tenório",
    sourceUrl: "https://skfb.ly/6WMWo",
    license: "Creative Commons Attribution",
    licenseUrl: "http://creativecommons.org/licenses/by/4.0/",
  },
}

export const retroMonitor: ModelDef = {
  id: "retro-monitor",
  src: "/models/face-screen.glb",
  idle: "look",
  scale: 1.0,
  onClick: () => toast.success("Monitor"),
  credit: {
    title: "Retro Computer Monitor",
    author: "Griffin Keller",
    sourceUrl: "https://skfb.ly/6GISZ",
    license: "CC Attribution-NonCommercial-ShareAlike",
    licenseUrl: "http://creativecommons.org/licenses/by-nc-sa/4.0/",
  },
}

export const moaiHead: ModelDef = {
  id: "moai-head",
  src: "/models/moai.glb",
  idle: "look",
  scale: 1.5,
  credit: {
    title: "Moai Stylized Hard Surface Stone Head Game Ready",
    author: "Pit.cl0103",
    sourceUrl: "https://skfb.ly/pOowo",
    license: "Creative Commons Attribution",
    licenseUrl: "http://creativecommons.org/licenses/by/4.0/",
  },
}

export const email: ModelDef = {
  id: "email",
  src: "/models/3d_icons__email.glb",
  idle: "orbit",
  scale: 1.3,
  credit: {
    title: "3D icons / Email",
    author: "Sparrow",
    sourceUrl: "https://skfb.ly/6wtyp",
    license: "Creative Commons Attribution",
    licenseUrl: "http://creativecommons.org/licenses/by/4.0/",
  },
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
  idle: "sway",
  scale: 1.2,
}

export const neuralNetwork: ModelDef = {
  id: "neural-network",
  src: "/models/neural_network_statue.glb",
  idle: "spin",
  scale: 1.8,
  credit: {
    title: "Neural Network Statue",
    author: "Nixak",
    sourceUrl: "https://skfb.ly/6SWAt",
    license: "Creative Commons Attribution",
    licenseUrl: "http://creativecommons.org/licenses/by/4.0/",
  },
}


export const chessPiece: ModelDef = {
  id: "chess-piece",
  src: "/models/chess_pawn.glb",
  idle: "bounce",
  scale: 1.3,
  credit: {
    title: "Chess Piece - King",
    author: "danielpaulse",
    sourceUrl: "https://skfb.ly/6SAJH",
    license: "Creative Commons Attribution",
    licenseUrl: "http://creativecommons.org/licenses/by/4.0/",
  },
}


/** Every model the site can show. Add new ones here so their credits are listed. */
export const models: ModelDef[] = [
  orbitCube,
  spinCube,
  lookCube,
  bounceCube,
  breatheCube,
  swayCube,
  driftCube,
  trophyCup,
  retroMonitor,
  moaiHead,
  email,
  boxingGloves,
  emblem,
  camonote,
  neuralNetwork,
  chessPiece,
]
