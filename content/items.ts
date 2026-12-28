import { AboutPreview } from "@/components/preview/about/AboutPreview"
import { LinkPreview } from "@/components/preview/contact/LinkPreview"
import { ChessPreview } from "@/components/preview/fun/ChessPreview"
import { TrophiesPreview } from "@/components/preview/fun/TrophiesPreview"
import { CreditsPreview } from "@/components/preview/system/CreditsPreview"
import { SettingsPreview } from "@/components/preview/system/SettingsPreview"
import { copyText, openPreview } from "@/content/actions"
import { overviewTutorial } from "@/content/overview-tutorial"
import { retroMonitor, trophyCup, boxingGloves, emblem, email, camonote, neuralNetwork, chessPiece, linkedin, github, laptop, kangaroo, settingsCog, cat} from "@/content/models"
import { ChessIcon, CreditsIcon, EducationIcon, EmailIcon, GithubIcon, ItemIcon, LinkedinIcon, OverviewIcon, SettingsIcon, SuitcaseIcon, TrophyIcon, WorkIcon } from "@/components/xmb/icons"
import type { XmbItem } from "@/content/site"

const emailAddress = "me@miladggg.com"

export const aboutItems: XmbItem[] = [
  {
    id: "intro",
    label: "Milad",
    year: "Portfolio",
    summary: "Overview",
    description: "Hey! I'm Milad Ghasembeigi. Welcome to my XMB inspired portfolio. This site contains my projects, contact information and some fun easter eggs.",
    summaryExtra: overviewTutorial,
    resume: { href: "/resume.pdf", label: "Download resume" },
    model: retroMonitor,
    icon: OverviewIcon,
    activate: openPreview(AboutPreview),
  },
  {
    id: "work",
    label: "What I do",
    summary: "Skills",
    description:
      "I am a full-stack developer with a broad range of skills across software development. I am passionate about modern web development, and I am always learning new tools and languages. Examples of some of my work can be found on my resume or this site!",
    tags: ["Full-Stack", "Web"],
    model: laptop,
    icon: WorkIcon,
    activate: openPreview(AboutPreview),
  },
  {
    id: "education",
    label: "Education",
    year: "2026",
    summary: "Bachelor's Degree",
    description: "Graduated from The University of Sydney. Pursued a Bachelor of Science, majoring in Computer Science with a minor in Software Engineering. Achieved a WAM of 79.6 (CSE units).",
    tags: ["Distinction"],
    color: "#2b260e",
    model: emblem,
    icon: EducationIcon,
    activate: openPreview(AboutPreview),
  },
  {
    id: "place",
    label: "Open to work",
    summary: "Sydney",
    description:
      "Based in Sydney, Australia 🇦🇺. Open to on-site and remote work, and happy to relocate for the right role, including overseas. Feel free to contact me!",
    color: "#003010",
    model: kangaroo,
    icon: SuitcaseIcon,
    activate: openPreview(AboutPreview),
  },
]

export const projectItems: XmbItem[] = [
    {
    id: "mma",
    label: "Fairfield MMA",
    year: "2026 - Present",
    summary: "Full-stack business application",
    description: "A full-stack web application. Manages automated email enquiries in order to on-board new interested members. Responsive mobile-first design, latest Instagram posts and more. Deployed and consistently handles ~80 visits and ~3 enquiries per week.",
    tags: ["Web", "Front-end", "Back-end"],
    image: "/previews/fairfieldmma.gif",
    href: "https://fairfieldmma.com",
    icon: ItemIcon,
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
    icon: ItemIcon,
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
    source: "https://github.com/MiladGGG/cornelius-neural-network",
    icon: ItemIcon,
    activate: openPreview(LinkPreview),
    color: "#241808",
    model: neuralNetwork,
  },
  {
    id: "maze",
    label: "Maze Bot",
    year: "2024",
    summary: "C++ & Arduino",
    description:
      "Worked on as a group project for a university task. Bot uses Arduino hardware. Developed smooth steering: Performs smooth turns rather than hard 90° turns, resulting in a large advantage.",
    tags: ["C++", "Robotics"],
    image: "/previews/maze.gif",
    source: "https://github.com/MiladGGG/maze-navigation-bot",
    icon: ItemIcon,
    activate: openPreview(LinkPreview),
    color: "#06262a",
  },
  {
    id: "cats-vs-fruit",
    label: "Cats Vs Fruit",
    year: "2023",
    summary: "Unity 3D Game",
    description:
      "Tower Defense video game, created in 2023. This project was developed as a Multimedia HSC final project. Nominated for a SHAPE 2023 award.",
    tags: ["C#", "Game"],
    image: "/previews/cats-vs-fruit.gif",
    source: "https://github.com/MiladGGG/cats-vs-fruit",
    href: "https://drive.google.com/file/d/1s8L2dMWFBGmhHhdp3ad_opAOun_5LSwG",
    model: cat,
    icon: ItemIcon,
    activate: openPreview(LinkPreview),
  },
  {
    id: "steam-connect",
    label: "Steam Connect",
    summary: "Authentication",
    description:
      "OAuth authentication done using the popular gaming service, Steam. The site prompts a user to sign in via Steam, from there, the Steam API is used to retrieve and display account and inventory information.",
    tags: ["Web", "Authentication"],
    image: "/previews/steam-connect.gif",
    icon: ItemIcon,
    activate: openPreview(LinkPreview),
    color: "#191919",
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
    icon: ItemIcon,
    activate: openPreview(LinkPreview),
  },
]

export const funItems: XmbItem[] = [
  {
    id: "chess",
    label: "Play me in chess",
    summary: "In-browser game",
    description:
      "Play offline against a chess bot modelled after myself. You play as white. This is a chess engine tuned to my skill level. See if you can beat me! This page also keeps score of all site visitors who win/lose.",
    tags: ["Game"],
    model: chessPiece,
    icon: ChessIcon,
    activate: openPreview(ChessPreview),
  },
  {
    id: "trophies",
    label: "Trophies",
    summary: "Achievements",
    description: "Collect achievements throughout this website. Some hidden, some not...",
    model: trophyCup,
    icon: TrophyIcon,
    activate: openPreview(TrophiesPreview),
  },
]

export const contactItems: XmbItem[] = [
  {
    id: "linkedin",
    label: "LinkedIn",
    description: "This is one of the best ways to reach me. Let's connect!",
    summary: "Professional Profile",
    href: "https://www.linkedin.com/in/milad-ghasembeigi/",
    tags: ["https://www.linkedin.com/in/milad-ghasembeigi/"],
    icon: LinkedinIcon,
    activate: openPreview(LinkPreview),
    model: linkedin,
    color: "#002654",
  },
  {
    id: "email",
    label: "Email",
    description: `Copy my email address to your clipboard.`,
    tags: [emailAddress],
    icon: EmailIcon,
    activate: copyText(emailAddress),
    model: email,
  },
  {
    id: "github",
    label: "GitHub",
    summary: "Code",
    description: "Feel free to take a look at my projects. Please drop a star while you're there 😁.",
    tags: ["https://github.com/MiladGGG"],
    href: "https://github.com/MiladGGG",
    model: github,
    icon: GithubIcon,
    activate: openPreview(LinkPreview),
    color: "#191919",
  },
]

export const systemItems: XmbItem[] = [
  {
    id: "settings",
    label: "Settings",
    summary: "Tweak Site",
    description: "Customise the theme, background and 3D rendering.",
    model: settingsCog,
    icon: SettingsIcon,
    activate: openPreview(SettingsPreview),
  },
  {
    id: "credits",
    label: "Credits",
    description: "The 3D models and other work used on this site. Non-credited 3D models are created by myself.",
    icon: CreditsIcon,
    activate: openPreview(CreditsPreview),
  },
]
