import { AboutPreview } from "@/components/preview/about/AboutPreview"
import { CounterPreview } from "@/components/preview/about/CounterPreview"
import { LinkPreview } from "@/components/preview/contact/LinkPreview"
import { ChessPreview } from "@/components/preview/fun/ChessPreview"
import { TrophiesPreview } from "@/components/preview/fun/TrophiesPreview"
import { ProjectPreview } from "@/components/preview/projects/ProjectPreview"
import { CreditsPreview } from "@/components/preview/system/CreditsPreview"
import { SettingsPreview } from "@/components/preview/system/SettingsPreview"
import { copyText, openPreview, setColor } from "@/content/actions"
import { chessElo } from "@/content/chess"
import { sampleButtons } from "@/content/sample-buttons"
import { moaiHead, retroMonitor, trophyCup, boxingGloves, emblem, email, camonote, neuralNetwork, chessPiece } from "@/content/models"
import type { XmbItem } from "@/content/site"

const emailAddress = "hello@cornelius.dev"

export const aboutItems: XmbItem[] = [
  {
    id: "intro",
    label: "Cornelius",
    year: "Portfolio",
    summary: "Designer",
    description:
      "Designer and engineer making quiet, precise interfaces. Replace this with a short introduction in your own voice.",
    summaryExtra: sampleButtons,
    tags: ["Interface", "Engineering"],
    image: "/placeholders/about.svg",
    resume: { href: "/resume.pdf", label: "Download resume" },
    model: retroMonitor,
    activate: openPreview(AboutPreview),
  },
  {
    id: "practice",
    label: "Practice",
    description:
      "Product design, front-end engineering, and the narrow space where a control should feel inevitable.",
    tags: ["Design", "TypeScript", "WebGL"],
    model: moaiHead,
    activate: openPreview(CounterPreview),
  },
  {
    id: "now",
    label: "Now",
    year: "2026",
    description: "Open for selected work. This line is placeholder copy until you describe what you are doing.",
    tags: ["Available"],
    color: "#0c241c",
    model: emblem,
  },
  {
    id: "place",
    label: "Based remotely",
    description: "Working across time zones. Swap this for the city you want on the menu.",
    tags: ["Remote"],
    color: "#1c140c",
    activate: setColor("#440000"),
  },
]

export const projectItems: XmbItem[] = [
  {
    id: "northwind",
    label: "Northwind",
    description: "A field guide for a family of weather instruments. Readings, histories, and a calm setup flow.",
    tags: ["Product", "Next.js"],
    image: "/placeholders/northwind.svg",
    href: "https://example.com/northwind",
    source: "https://github.com/example/northwind",
    activate: openPreview(ProjectPreview),
    color: "#0e2438",
    model: camonote,
  },
  {
    id: "lumen",
    label: "Lumen",
    description:
      "Gallery lighting for a small museum. Scenes crossfade, and the wall labels stay in time with the room.",
    tags: ["Install", "Controls"],
    image: "/placeholders/lumen.svg",
    href: "https://example.com/lumen",
    source: "https://github.com/example/lumen",
    activate: openPreview(ProjectPreview),
    color: "#241808",
    model: neuralNetwork,
  },
  {
    id: "harbor",
    label: "Harbor",
    summary: "Ferry board",
    description: "A scheduling board for an independent ferry. Departures, crew, and weather on one quiet surface.",
    tags: ["Operations", "Maps"],
    image: "/placeholders/harbor.svg",
    href: "https://example.com/harbor",
    source: "https://github.com/example/harbor",
    activate: openPreview(ProjectPreview),
    color: "#082028",
  },
  {
    id: "paperweight",
    label: "Paperweight",
    description: "A reading archive with margin notes. Long texts, short marks, and a library that stays out of the way.",
    tags: ["Editorial", "Archive"],
    image: "/placeholders/paperweight.svg",
    href: "https://example.com/paperweight",
    source: "https://github.com/example/paperweight",
    activate: openPreview(ProjectPreview),
  },
  {
    id: "kite",
    label: "Kite",
    description: "A map of weekend flight paths. Wind, launch sites, and the log of an afternoon in the air.",
    tags: ["Map", "Mobile"],
    image: "/placeholders/kite.svg",
    href: "https://example.com/kite",
    source: "https://github.com/example/kite",
    activate: openPreview(ProjectPreview),
    color: "#1a1024",
  },
  {
    id: "fieldnote",
    label: "Fieldnote",
    description: "Offline notes for site visits. Photos, voice, and a timeline that still works when the signal drops.",
    tags: ["Offline", "Notes"],
    image: "/placeholders/fieldnote.svg",
    href: "https://example.com/fieldnote",
    source: "https://github.com/example/fieldnote",
    activate: openPreview(ProjectPreview),
    color: "#141c0c",
  },
]

export const funItems: XmbItem[] = [
  {
    id: "chess",
    label: "Beat me at chess",
    summary: "Play White",
    description: `Play White against an opponent rated ${chessElo}.`,
    tags: ["Chess"],
    color: "#331500",
    model: chessPiece,
    activate: openPreview(ChessPreview),
  },
  {
    id: "trophies",
    label: "Trophies",
    description: "Bronze, silver, gold, and the one that waits for the rest.",
    model: trophyCup,
    activate: openPreview(TrophiesPreview),
  },
]

export const contactItems: XmbItem[] = [
  {
    id: "email",
    label: "Email",
    description: `${emailAddress}. Replace this address before you publish.`,
    tags: [emailAddress],
    activate: copyText(emailAddress),
    model: email,
    color: "#181428",
  },
  {
    id: "github",
    label: "GitHub",
    summary: "Code",
    description: "Code, experiments, and notes. Point this at your profile.",
    tags: ["github.com/example"],
    href: "https://github.com/example",
    model: boxingGloves,
    activate: openPreview(LinkPreview),
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    description: "A shorter version of the work, for people who look there first.",
    tags: ["in/example"],
    href: "https://www.linkedin.com/in/example",
    activate: openPreview(LinkPreview),
    color: "#0c1c18",
  },
]

export const systemItems: XmbItem[] = [
  {
    id: "settings",
    label: "Settings",
    description: "Themes for the background, the column items, and the text. Retro mode quiets the background.",
    activate: openPreview(SettingsPreview),
  },
  {
    id: "credits",
    label: "Credits",
    description: "The models and other work used on this site.",
    activate: openPreview(CreditsPreview),
  },
]
