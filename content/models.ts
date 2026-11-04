export type ModelIdle = "orbit" | "spin" | "look" | "bounce"

export type ModelDef = {
  id: string
  idle: ModelIdle
  color?: string
  /** File in `public/`, usually an `.obj`. When set, this is the mesh. */
  src?: string
  /** Primitive used when `src` is omitted. */
  shape?: "box"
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
