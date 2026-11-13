export type SiteTheme = {
  id: string
  name: string
  background: string
  item: string
  text: string
}

export const themes: SiteTheme[] = [
  { id: "default", name: "Default", background: "#000000", item: "#dadada", text: "#f5f8ff" },
  { id: "cool-blue", name: "Nostalgic", background: "#142645", item: "#EEEEEE", text: "#e5f4ff" },
  { id: "pink-neon", name: "Neon", background: "#1a0614", item: "#ED87D9", text: "#ffd0f0" },
  { id: "crimson-red", name: "Crimson Red", background: "#4B0000", item: "#ccaaaa", text: "#ffe6cc" },
  { id: "violet-night", name: "Violet night", background: "#100818", item: "#b388ff", text: "#f0e6ff" },
]

export const settingsStorageKey = "xmb-settings"
