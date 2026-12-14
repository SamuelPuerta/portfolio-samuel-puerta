import type { UiCopy } from "./types";

export const uiEs: UiCopy = {
  meta: {
    title: "Samuel Puerta Patiño — Ingeniería de sistemas y desarrollo de software",
    description:
      "Estudiante de Ingeniería de Sistemas en etapa final (Universidad de Antioquia) y auxiliar de programación en el SIU. Desarrollo de software Full Stack, backend, automatización e integración de sistemas, datos e inteligencia artificial. Proyectos, decisiones técnicas y código en GitHub.",
    ogLocale: "es_CO",
    jobTitle: "Estudiante de Ingeniería de Sistemas",
  },
  skipToContent: "Saltar al contenido",
  nav: {
    aria: "Principal",
    ariaMobile: "Principal (móvil)",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    items: [
      { id: "sobre-mi", label: "Sobre mí" },
      { id: "experiencia", label: "Experiencia" },
      { id: "proyectos", label: "Proyectos" },
      { id: "habilidades", label: "Habilidades" },
      { id: "contacto", label: "Contacto" },
    ],
  },
  theme: {
    toLight: "Cambiar a tema claro",
    toDark: "Cambiar a tema oscuro",
    light: "Tema claro",
    dark: "Tema oscuro",
  },
  locale: {
    switchTo: "Cambiar a inglés",
    label: "Idioma",
  },
  hero: {
    whoami: "whoami",
    srName: " — Samuel Puerta Patiño",
    title: "Del código a",
    titleAccent: "la solución.",
    phrases: [
      "desarrollo Full Stack",
      "backend · APIs · bases de datos",
      "cloud serverless en AWS",
      "datos e inteligencia artificial",
      "automatización e integración",
      "apps móviles con Kotlin",
    ],
    intro:
      "Construyo tecnología con propósito. Desarrollo software Full Stack y exploro el potencial de los datos y la inteligencia artificial para crear productos tecnológicos útiles, funcionales y bien construidos.",
    viewProjects: "Ver proyectos",
    contact: "Contacto",
    facts: [
      ["nombre", "Samuel Puerta Patiño"],
      ["formación", "Ing. de Sistemas · UdeA (etapa final)"],
      ["trabajo", "Auxiliar de Programación · SIU, UdeA"],
      ["ubicación", "Medellín, Colombia"],
    ],
    portraitAlt: "Retrato de Samuel Puerta Patiño",
    photoCaption: "samuel@udea · Medellín",
    chips: {
      stack: "full stack",
      cloud: "cloud",
      data: "datos e IA",
    },
    scroll: "desplázate",
  },
  marquee: {
    aria: "Tecnologías usadas en mis proyectos",
  },
  about: {
    path: "~/sobre-mi",
    title: "Sobre mí",
    lead: "Estudio Ingeniería de Sistemas en la Universidad de Antioquia, en la etapa final de la carrera. Desde julio de 2025 trabajo como auxiliar de programación en el SIU (Sede de Investigación Universitaria) de la UdeA. Antes trabajé cuatro años como técnico de sistemas independiente (2020–2024).",
    cards: [
      {
        key: "01",
        title: "Qué hago",
        body: "Desarrollo software de punta a punta: modelar datos, diseñar APIs, escribir pruebas, automatizar el despliegue y construir interfaces web y apps móviles nativas con Kotlin y Jetpack Compose.",
      },
      {
        key: "02",
        title: "Qué me interesa",
        body: "Lo que rodea al código: infraestructura como código con Terraform y Serverless Framework, integración de servicios con n8n, correo y colas de mensajes, procesamiento de datos y la puesta en marcha de modelos de machine learning.",
      },
      {
        key: "03",
        title: "Cómo lo cuento",
        body: "He trabajado en solitario y en equipo, en proyectos académicos, uno aplicado a una organización real y práctica personal. En cada proyecto indico de qué tipo es, si fue individual o en equipo y qué parte me corresponde.",
      },
    ],
    outro:
      "Prefiero mostrar el código, las pruebas y las decisiones que enumerar tecnologías: los proyectos de la sección 03 tienen su repositorio público para revisarlos.",
  },
  experience: {
    path: "~/experiencia",
    title: "Experiencia",
    intro:
      "Separo la experiencia laboral de los proyectos aplicados y de los académicos, que aparecen más abajo.",
    work: "Experiencia laboral",
    applied: "Proyecto aplicado a una organización",
    appliedBadge: "Proyecto aplicado",
  },
  projects: {
    path: "~/proyectos",
    title: "Proyectos",
    intro:
      "Ocho proyectos explicados con su contexto, mi contribución y sus límites. Todos son académicos; cada uno indica si fue individual o en equipo, y tres tienen demo en línea.",
    myPart: "Mi parte: ",
    viewDetail: "Ver detalle",
    code: "Código",
    liveDemo: "Demo en línea",
    otherHeading: "ls ~/otros-proyectos",
    opensDemo: "(abre la demo)",
    opensRepo: "(abre el repositorio en GitHub)",
  },
  skills: {
    path: "~/habilidades",
    title: "Habilidades",
    intro:
      "Organizadas por área y ligadas a los proyectos donde las usé. Cuando el uso fue puntual o introductorio, lo indico.",
  },
  education: {
    path: "~/formacion",
    title: "Formación",
  },
  contact: {
    path: "~/contacto",
    title: "¿Hablamos?",
    intro:
      "Si quieres conversar sobre un proyecto, una colaboración o algo de lo que ves aquí, escríbeme. El correo es el canal más directo.",
    terminal: 'mail -s "hola"',
    writeMe: "Escribirme",
    copyEmail: "Copiar correo",
    copied: "Copiado",
    copiedStatus: "Correo copiado al portapapeles",
  },
  footer: {
    location: "Medellín, Colombia",
  },
  modes: {
    individual: "Individual",
    team: "En equipo",
  },
  projectPage: {
    allProjects: "Todos los proyectos",
    repository: "Repositorio",
    nextProject: "Siguiente proyecto",
    blocks: {
      problem: "Contexto y problema",
      solution: "Solución",
      screenshot: "Así se ve",
      contribution: "Mi contribución",
      decisions: "Decisiones técnicas",
      stack: "Tecnologías",
      evidence: "Evidencia",
      improvements: "Límites y mejoras",
    },
  },
};
