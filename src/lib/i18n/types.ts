export type Mode = "individual" | "team";

export type Screenshot = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

export type Project = {
  slug: string;
  name: string;
  short: string;
  tagline: string;
  kind: string;
  mode: Mode;
  modeNote?: string;
  year: string;
  status: string;
  problem: string;
  solution: string[];
  contribution: string[];
  decisions: string[];
  stack: string[];
  evidence: string[];
  improvements: string[];
  repo: string;
  demo?: { href: string; label: string };
  docs?: { href: string; label: string }[];
  demoNote?: string;
  screenshots?: Screenshot[];
  platform?: string;
  image?: Screenshot;
};

export type OtherProject = {
  name: string;
  line: string;
  href: string;
  demo?: boolean;
  area: string;
  mode: Mode;
};

export type ExperienceItem = {
  role: string;
  org: string;
  period: string;
  detail?: string;
};

export type AppliedProject = {
  title: string;
  org: string;
  period: string;
  tags: string[];
  nature: string;
  summary: string;
  points: string[];
  stack: string[];
  note: string;
};

export type Skill = { name: string; usedIn: string[]; note?: string };

export type SkillArea = { area: string; description: string; skills: Skill[] };

export type SiteContent = {
  projects: Project[];
  otherProjects: OtherProject[];
  experience: ExperienceItem[];
  appliedProject: AppliedProject;
  education: ExperienceItem[];
  skillAreas: SkillArea[];
};

export type UiCopy = {
  meta: {
    title: string;
    description: string;
    ogLocale: string;
    jobTitle: string;
  };
  skipToContent: string;
  nav: {
    aria: string;
    ariaMobile: string;
    openMenu: string;
    closeMenu: string;
    items: { id: string; label: string }[];
  };
  theme: {
    toLight: string;
    toDark: string;
    light: string;
    dark: string;
  };
  locale: {
    switchTo: string;
    label: string;
  };
  hero: {
    whoami: string;
    srName: string;
    title: string;
    titleAccent: string;
    phrases: string[];
    intro: string;
    viewProjects: string;
    contact: string;
    facts: [string, string][];
    portraitAlt: string;
    photoCaption: string;
    chips: { stack: string; cloud: string; data: string };
    scroll: string;
  };
  marquee: {
    aria: string;
  };
  about: {
    path: string;
    title: string;
    lead: string;
    cards: { key: string; title: string; body: string }[];
    outro: string;
  };
  experience: {
    path: string;
    title: string;
    intro: string;
    work: string;
    applied: string;
    appliedBadge: string;
  };
  projects: {
    path: string;
    title: string;
    intro: string;
    myPart: string;
    viewDetail: string;
    code: string;
    liveDemo: string;
    otherHeading: string;
    opensDemo: string;
    opensRepo: string;
  };
  skills: {
    path: string;
    title: string;
    intro: string;
  };
  education: {
    path: string;
    title: string;
  };
  contact: {
    path: string;
    title: string;
    intro: string;
    terminal: string;
    writeMe: string;
    copyEmail: string;
    copied: string;
    copiedStatus: string;
  };
  footer: {
    location: string;
  };
  modes: Record<Mode, string>;
  projectPage: {
    allProjects: string;
    repository: string;
    nextProject: string;
    blocks: {
      problem: string;
      solution: string;
      screenshot: string;
      contribution: string;
      decisions: string;
      stack: string;
      evidence: string;
      improvements: string;
    };
  };
};
