import { openLink, setColor } from "@/content/actions"
import { bounceCube, lookCube, orbitCube, spinCube } from "@/content/models"
import type { XmbItem } from "@/content/site"

export const aboutItems: XmbItem[] = [
  {
    id: "intro",
    label: "Cornelius",
    year: "Portfolio",
    summary:
      "Designer and engineer making quiet, precise interfaces. Replace this with a short introduction in your own voice.",
    tags: ["Interface", "Engineering"],
    image: "/placeholders/about.svg",
    color: "#10182e",
    model: orbitCube,
    activate: setColor("#FFFFFF"),
  },
  {
    id: "practice",
    label: "Practice",
    summary:
      "Product design, front-end engineering, and the narrow space where a control should feel inevitable.",
    tags: ["Design", "TypeScript", "WebGL"],
  },
  {
    id: "now",
    label: "Now",
    year: "2026",
    summary: "Open for selected work. This line is placeholder copy until you describe what you are doing.",
    tags: ["Available"],
    color: "#0c241c",
    model: spinCube,
  },
  {
    id: "place",
    label: "Based remotely",
    summary: "Working across time zones. Swap this for the city you want on the menu.",
    tags: ["Remote"],
    color: "#1c140c",
  },
]

export const projectItems: XmbItem[] = [
  {
    id: "northwind",
    label: "Northwind",
    year: "2025",
    summary: "A field guide for a family of weather instruments. Readings, histories, and a calm setup flow.",
    tags: ["Product", "Next.js"],
    image: "/placeholders/northwind.svg",
    href: "https://example.com/northwind",
    color: "#0e2438",
    model: lookCube,
  },
  {
    id: "lumen",
    label: "Lumen",
    year: "2025",
    summary:
      "Gallery lighting for a small museum. Scenes crossfade, and the wall labels stay in time with the room.",
    tags: ["Install", "Controls"],
    image: "/placeholders/lumen.svg",
    href: "https://example.com/lumen",
    color: "#241808",
    model: bounceCube,
  },
  {
    id: "harbor",
    label: "Harbor",
    year: "2024",
    summary: "A scheduling board for an independent ferry. Departures, crew, and weather on one quiet surface.",
    tags: ["Operations", "Maps"],
    image: "/placeholders/harbor.svg",
    href: "https://example.com/harbor",
    color: "#082028",
  },
  {
    id: "paperweight",
    label: "Paperweight",
    year: "2024",
    summary: "A reading archive with margin notes. Long texts, short marks, and a library that stays out of the way.",
    tags: ["Editorial", "Archive"],
    image: "/placeholders/paperweight.svg",
    href: "https://example.com/paperweight",
  },
  {
    id: "kite",
    label: "Kite",
    year: "2023",
    summary: "A map of weekend flight paths. Wind, launch sites, and the log of an afternoon in the air.",
    tags: ["Map", "Mobile"],
    image: "/placeholders/kite.svg",
    href: "https://example.com/kite",
    color: "#1a1024",
    model: spinCube,
  },
  {
    id: "fieldnote",
    label: "Fieldnote",
    year: "2023",
    summary: "Offline notes for site visits. Photos, voice, and a timeline that still works when the signal drops.",
    tags: ["Offline", "Notes"],
    image: "/placeholders/fieldnote.svg",
    href: "https://example.com/fieldnote",
    color: "#141c0c",
  },
]

export const experienceItems: XmbItem[] = [
  {
    id: "studio-north",
    label: "Studio North",
    year: "2024 — 2026",
    summary:
      "Product designer. Led the interface for a tools company, from the first sketch through the shipped console.",
    tags: ["Design", "Leadership"],
    image: "/placeholders/studio.svg",
    color: "#241018",
    model: lookCube,
  },
  {
    id: "relay",
    label: "Relay",
    year: "2022 — 2024",
    summary:
      "Frontend engineer. Built the customer console, the settings cross, and the parts of the product people touch daily.",
    tags: ["TypeScript", "React"],
    image: "/placeholders/relay.svg",
    color: "#121820",
    model: bounceCube,
  },
  {
    id: "independent",
    label: "Independent",
    year: "2019 — 2022",
    summary:
      "Selected collaborations with studios and small teams. Identity, product, and the occasional difficult interaction.",
    tags: ["Freelance"],
  },
]

export const contactItems: XmbItem[] = [
  {
    id: "email",
    label: "Email",
    summary: "hello@example.com. Replace this address before you publish.",
    tags: ["hello@example.com"],
    href: "mailto:hello@example.com",
    color: "#181428",
  },
  {
    id: "github",
    label: "GitHub",
    summary: "Code, experiments, and notes. Point this at your profile.",
    tags: ["github.com/example"],
    href: "https://github.com",
    model: orbitCube,
    activate: openLink("https://github.com"),
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    summary: "A shorter version of the work, for people who look there first.",
    tags: ["in/example"],
    href: "https://www.linkedin.com",
    color: "#0c1c18",
  },
]
