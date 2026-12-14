import type { UiCopy } from "./types";

export const uiEn: UiCopy = {
  meta: {
    title: "Samuel Puerta Patiño — Systems engineering and software development",
    description:
      "Final-year Systems Engineering student at Universidad de Antioquia and programming assistant at SIU. Full Stack software development, backend, automation and systems integration, data and artificial intelligence. Projects, technical decisions and code on GitHub.",
    ogLocale: "en_US",
    jobTitle: "Systems Engineering student",
  },
  skipToContent: "Skip to content",
  nav: {
    aria: "Main",
    ariaMobile: "Main (mobile)",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    items: [
      { id: "sobre-mi", label: "About" },
      { id: "experiencia", label: "Experience" },
      { id: "proyectos", label: "Projects" },
      { id: "habilidades", label: "Skills" },
      { id: "contacto", label: "Contact" },
    ],
  },
  theme: {
    toLight: "Switch to light theme",
    toDark: "Switch to dark theme",
    light: "Light theme",
    dark: "Dark theme",
  },
  locale: {
    switchTo: "Switch to Spanish",
    label: "Language",
  },
  hero: {
    whoami: "whoami",
    srName: " — Samuel Puerta Patiño",
    title: "From code to",
    titleAccent: "the solution.",
    phrases: [
      "Full Stack development",
      "backend · APIs · databases",
      "serverless cloud on AWS",
      "data and artificial intelligence",
      "automation and integration",
      "mobile apps with Kotlin",
    ],
    intro:
      "I build technology with purpose. I develop Full Stack software and explore the potential of data and artificial intelligence to create useful, functional and well-built technology products.",
    viewProjects: "View projects",
    contact: "Contact",
    facts: [
      ["name", "Samuel Puerta Patiño"],
      ["education", "Systems Engineering · UdeA (final year)"],
      ["work", "Programming Assistant · SIU, UdeA"],
      ["location", "Medellín, Colombia"],
    ],
    portraitAlt: "Portrait of Samuel Puerta Patiño",
    photoCaption: "samuel@udea · Medellín",
    chips: {
      stack: "full stack",
      cloud: "cloud",
      data: "data & AI",
    },
    scroll: "scroll",
  },
  marquee: {
    aria: "Technologies used in my projects",
  },
  about: {
    path: "~/about",
    title: "About me",
    lead: "I study Systems Engineering at Universidad de Antioquia, in the final stage of the degree. Since July 2025 I have worked as a programming assistant at SIU (Sede de Investigación Universitaria) at UdeA. Before that, I worked for four years as an independent IT technician (2020–2024).",
    cards: [
      {
        key: "01",
        title: "What I do",
        body: "I develop software end to end: modeling data, designing APIs, writing tests, automating deployment, and building web interfaces and native mobile apps with Kotlin and Jetpack Compose.",
      },
      {
        key: "02",
        title: "What interests me",
        body: "What surrounds the code: infrastructure as code with Terraform and Serverless Framework, service integration with n8n, email and message queues, data processing, and putting machine learning models into production.",
      },
      {
        key: "03",
        title: "How I present it",
        body: "I have worked alone and in teams, on academic projects, one applied to a real organization, and personal practice. For each project I state what kind it is, whether it was individual or team-based, and which part is mine.",
      },
    ],
    outro:
      "I prefer to show the code, the tests and the decisions rather than list technologies: the projects in section 03 have public repositories you can review.",
  },
  experience: {
    path: "~/experience",
    title: "Experience",
    intro:
      "I separate work experience from applied and academic projects, which appear further down.",
    work: "Work experience",
    applied: "Project applied within an organization",
    appliedBadge: "Applied project",
  },
  projects: {
    path: "~/projects",
    title: "Projects",
    intro:
      "Eight projects explained with their context, my contribution and their limits. All are academic; each one states whether it was individual or team-based, and three have live demos.",
    myPart: "My part: ",
    viewDetail: "View details",
    code: "Code",
    liveDemo: "Live demo",
    otherHeading: "ls ~/other-projects",
    opensDemo: "(opens the demo)",
    opensRepo: "(opens the GitHub repository)",
  },
  skills: {
    path: "~/skills",
    title: "Skills",
    intro:
      "Organized by area and linked to the projects where I used them. When the use was occasional or introductory, I say so.",
  },
  education: {
    path: "~/education",
    title: "Education",
  },
  contact: {
    path: "~/contact",
    title: "Let's talk?",
    intro:
      "If you want to talk about a project, a collaboration or anything you see here, write to me. Email is the most direct channel.",
    terminal: 'mail -s "hello"',
    writeMe: "Write to me",
    copyEmail: "Copy email",
    copied: "Copied",
    copiedStatus: "Email copied to clipboard",
  },
  footer: {
    location: "Medellín, Colombia",
  },
  modes: {
    individual: "Individual",
    team: "Team",
  },
  projectPage: {
    allProjects: "All projects",
    repository: "Repository",
    nextProject: "Next project",
    blocks: {
      problem: "Context and problem",
      solution: "Solution",
      screenshot: "How it looks",
      contribution: "My contribution",
      decisions: "Technical decisions",
      stack: "Technologies",
      evidence: "Evidence",
      improvements: "Limitations and next steps",
    },
  },
};
