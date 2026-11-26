export type SiteTheme = {
  id: string
  name: string
  background: string
  item: string
  text: string
}

export const themes: SiteTheme[] = [
  { id: "cool-blue", name: "Nostalgic", background: "#102f52", item: "#fffafa", text: "#e5f4ff" },
  { id: "pink-neon", name: "Neon", background: "#2b001e", item: "#ebdeff", text: "#ffd0f0" },
  { id: "crimson-red", name: "Crimson Red", background: "#230206", item: "#ffd0d0", text: "#ffe6cc" },
  { id: "violet", name: "Violet", background: "#100818", item: "#d8c2ff", text: "#f0e6ff" },
  { id: "national", name: "National", background: "#043100", item: "#f7fcba", text: "#e7ffe6" },

]

export const settingsStorageKey = "xmb-settings"
