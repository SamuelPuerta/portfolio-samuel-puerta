import { SectionHeading } from "./SectionHeading";

const cards = [
  {
    k: "01",
    title: "Qué hago",
    body: "Desarrollo software de punta a punta: modelar datos, diseñar APIs, escribir pruebas, automatizar el despliegue y construir interfaces web y apps móviles nativas con Kotlin y Jetpack Compose.",
  },
  {
    k: "02",
    title: "Qué me interesa",
    body: "Lo que rodea al código: infraestructura como código con Terraform y Serverless Framework, integración de servicios con n8n, correo y colas de mensajes, procesamiento de datos y la puesta en marcha de modelos de machine learning.",
  },
  {
    k: "03",
    title: "Cómo lo cuento",
    body: "He trabajado en solitario y en equipo, en proyectos académicos, uno aplicado a una organización real y práctica personal. En cada proyecto indico de qué tipo es, si fue individual o en equipo y qué parte me corresponde.",
  },
];

export function About() {
  return (
    <section
      id="sobre-mi"
      aria-labelledby="sobre-mi-titulo"
      className="mx-auto max-w-[1400px] px-5 py-24 sm:px-10"
    >
      <SectionHeading
        index="01"
        id="sobre-mi-titulo"
        path="~/sobre-mi"
        title="Sobre mí"
      />
      <p
        data-reveal
        className="max-w-4xl text-2xl leading-snug text-fg sm:text-3xl"
      >
        Estudio Ingeniería de Sistemas en la Universidad de Antioquia, en la
        etapa final de la carrera. Desde julio de 2025 trabajo como auxiliar de
        programación en el SIU (Sede de Investigación Universitaria) de la UdeA. Antes trabajé cuatro años como técnico de
        sistemas independiente (2020–2024).
      </p>
      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {cards.map((c, i) => (
          <div
            key={c.k}
            data-reveal
            style={{ "--d": `${i * 110}ms` } as React.CSSProperties}
          >
            <div data-tilt className="glass h-full p-7">
              <p className="font-mono text-sm text-accent">{c.k}</p>
              <h3 className="mt-3 font-mono text-xl font-semibold text-fg">
                {c.title}
              </h3>
              <p className="mt-3 leading-relaxed text-muted">{c.body}</p>
            </div>
          </div>
        ))}
      </div>
      <p data-reveal className="mt-10 max-w-3xl text-muted">
        Prefiero mostrar el código, las pruebas y las decisiones que enumerar
        tecnologías: los proyectos de la sección 03 tienen su repositorio
        público para revisarlos.
      </p>
    </section>
  );
}
