import { AboutPreview } from "@/components/preview/about/AboutPreview"
import { CounterPreview } from "@/components/preview/about/CounterPreview"
import { LinkPreview } from "@/components/preview/contact/LinkPreview"
import { ChessPreview } from "@/components/preview/fun/ChessPreview"
import { TrophiesPreview } from "@/components/preview/fun/TrophiesPreview"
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
    image: "/previews/about.svg",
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
    id: "education",
    label: "Education",
    year: "2026",
    description: "Graduate from The University of Sydney. Persued a Bachelor of Science, majoring in Computer Science.",
    tags: ["Available"],
    color: "#2b260e",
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
    id: "mma",
    label: "Fairfield MMA",
    summary: "Full-stack business application",
    description: "A full-stack web application. Manages automated email enquiries in order to on-board new interested members. Responsive mobile-first design, latest Instagram posts and more. Deployed and consistenly handles ~80 visits and ~3 enquiries per week.",
    tags: ["Web", "Front-end", "Back-end"],
    image: "/previews/fairfieldmma.gif",
    href: "https://fairfieldmma.com",
    activate: openPreview(LinkPreview),
    color: "#332323",
    model: boxingGloves,
  },
  {
    id: "camonote",
    label: "Camo Note",
    summary: "Privacy Word Processor",
    description: "My word processor. Enables you to write privately in public spaces. Privacy solution for shoulder surfing in public",
    tags: ["Web", "Front-end"],
    image: "/previews/camonote.gif",
    href: "https://camonote.miladggg.com",
    source: "https://github.com/miladggg/camo-note",
    activate: openPreview(LinkPreview),
    color: "#032c5a",
    model: camonote,
  },
  {
    id: "neural-network",
    label: "Neural Network",
    summary: "From Scratch",
    description:
      "Drawing Recognition Neural Network created from scratch in Python and using Numpy. The user draws onto a canvas, and the Neural Network will attempt to classify it. The model can be manually trained for 5 outputs.",
    tags: ["Neural networks"],
    image: "/previews/neural-network.gif",
    source: "https://github.com/miladggg/camo-note",
    activate: openPreview(LinkPreview),
    color: "#241808",
    model: neuralNetwork,
  },
  {
    id: "steam-connect",
    label: "Steam Connect",
    summary: "Authentication",
    description:
      "OAuth authentication done using the popular gaming service, Steam. The site prompts a user to sign in via Steam, from there, the Steam API is used to retrieve and display account and inventory information.",
    tags: ["Web", "Authentication"],
    image: "/previews/steam-connect.gif",
    source: "https://github.com/MiladGGG/steam-connect",
    activate: openPreview(LinkPreview),
    color: "#191919",
  },
  {
    id: "cats-vs-fruit",
    label: "Cats Vs Fruit",
    summary: "Unity 3D Game",
    description:
      "Tower Defense video game, created in 2023. This project developed as a Multimedia HSC final project. Nominated for a SHAPE 2023 award.",
    tags: ["C#", "Game"],
    image: "/previews/cats-vs-fruit.gif",
    source: "https://github.com/MiladGGG/cats-vs-fruit",
    activate: openPreview(LinkPreview),
    color: "#03260e",
  },
  {
    id: "maze",
    label: "Maze Bot",
    summary: "C++ & Arduino",
    description:
      "Worked on as a group project for a univeristy task. Bot uses Arduino hardware. Developed smooth steering: Performs smooth turns rather than hard 90° turns, resulting in a large advantage.",
    tags: ["C#", "Game"],
    image: "/previews/maze.gif",
    source: "https://github.com/MiladGGG/maze-navigation-bot",
    activate: openPreview(LinkPreview),
    color: "#06262a",
  },
  {
    id: "blog",
    label: "Blog",
    summary: "Personal Blog",
    description:
      "A small hub of my thoughts. Formerly hosted at miladggg.com. Before being replaced by this glorious site.",
    tags: ["Web"],
    image: "/previews/blog.png",
    href: "https://blog.miladggg.com",
    source: "https://github.com/MiladGGG/miladggg.com",
    activate: openPreview(LinkPreview),
    color: "#2a0623",
  },
]

export const funItems: XmbItem[] = [
  {
    id: "chess",
    label: "Play me in chess",
    summary: "In-browser game",
    description: "Play against a chess bot modelled after myself. You play as white. The light-weight game runs in the browser.",
    tags: ["Game"],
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
    activate: openPreview(LinkPreview),
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    description: "A shorter version of the work, for people who look there first.",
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
    color: "#1e1e1e",
  },
]
