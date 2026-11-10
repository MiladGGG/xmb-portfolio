import { AboutPreview } from "@/components/preview/about/AboutPreview"
import { CounterPreview } from "@/components/preview/about/CounterPreview"
import { GithubPreview } from "@/components/preview/contact/GithubPreview"
import { LinkedinPreview } from "@/components/preview/contact/LinkedinPreview"
import { ChessPreview } from "@/components/preview/fun/ChessPreview"
import { TrophiesPreview } from "@/components/preview/fun/TrophiesPreview"
import { FieldnotePreview } from "@/components/preview/projects/FieldnotePreview"
import { HarborPreview } from "@/components/preview/projects/HarborPreview"
import { KitePreview } from "@/components/preview/projects/KitePreview"
import { LumenPreview } from "@/components/preview/projects/LumenPreview"
import { NorthwindPreview } from "@/components/preview/projects/NorthwindPreview"
import { PaperweightPreview } from "@/components/preview/projects/PaperweightPreview"
import { CreditsPreview } from "@/components/preview/system/CreditsPreview"
import { SettingsPreview } from "@/components/preview/system/SettingsPreview"
import { copyText, openPreview, setColor } from "@/content/actions"
import { sampleButtons } from "@/content/sample-buttons"
import { bounceCube, breatheCube, driftCube, moaiHead, orbitCube, retroMonitor, spinCube, swayCube, trophyCup, boxingGloves, emblem, email, camonote, neuralNetwork, chessPiece} from "@/content/models"
import type { XmbItem } from "@/content/site"
 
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
    color: "#10182e",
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
    activate: openPreview(NorthwindPreview),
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
    activate: openPreview(LumenPreview),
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
    activate: openPreview(HarborPreview),
    color: "#082028",
    model: swayCube,
  },
  {
    id: "paperweight",
    label: "Paperweight",
    description: "A reading archive with margin notes. Long texts, short marks, and a library that stays out of the way.",
    tags: ["Editorial", "Archive"],
    image: "/placeholders/paperweight.svg",
    activate: openPreview(PaperweightPreview),
    model: driftCube,
  },
  {
    id: "kite",
    label: "Kite",
    description: "A map of weekend flight paths. Wind, launch sites, and the log of an afternoon in the air.",
    tags: ["Map", "Mobile"],
    image: "/placeholders/kite.svg",
    activate: openPreview(KitePreview),
    color: "#1a1024",
    model: spinCube,
  },
  {
    id: "fieldnote",
    label: "Fieldnote",
    description: "Offline notes for site visits. Photos, voice, and a timeline that still works when the signal drops.",
    tags: ["Offline", "Notes"],
    image: "/placeholders/fieldnote.svg",
    activate: openPreview(FieldnotePreview),
    color: "#141c0c",
    model: breatheCube,
  },
]

export const funItems: XmbItem[] = [
  {
    id: "chess",
    label: "Beat me at chess",
    summary: "Play White",
    description: "Play White against an opponent rated 1320.",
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
    description: "hello@cornelius.dev. Replace this address before you publish.",
    tags: ["hello@cornelius.dev"],
    activate: copyText("hello@cornelius.dev"),
    model: email,
    color: "#181428",
  },
  {
    id: "github",
    label: "GitHub",
    summary: "Code",
    description: "Code, experiments, and notes. Point this at your profile.",
    tags: ["github.com/example"],
    model: boxingGloves,
    activate: openPreview(GithubPreview),
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    description: "A shorter version of the work, for people who look there first.",
    tags: ["in/example"],
    activate: openPreview(LinkedinPreview),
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
