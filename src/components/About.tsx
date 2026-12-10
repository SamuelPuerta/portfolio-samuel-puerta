import { SectionHeading } from "./SectionHeading";

export function About() {
  return (
    <section
      id="sobre-mi"
      aria-labelledby="sobre-mi-titulo"
      className="mx-auto max-w-6xl px-5 py-16 sm:px-8"
    >
      <SectionHeading index="01" id="sobre-mi-titulo" title="Sobre mí" />
      <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:gap-16">
        <div className="space-y-5 text-[17px] leading-relaxed text-fg">
          <p>
            Soy estudiante de Ingeniería de Sistemas en la Universidad de
            Antioquia, en la etapa final de la carrera. Desde julio de 2025
            trabajo como auxiliar de programación en el SIU. Antes trabajé
            cuatro años como técnico de sistemas independiente (2020–2024).
          </p>
          <p className="text-muted">
            Mi trabajo se concentra en el backend: modelar datos, diseñar APIs,
            escribir pruebas y automatizar el despliegue. Me interesa también
            lo que rodea al código: infraestructura como código con Terraform y
            Serverless Framework, integración de servicios con n8n, correo y
            colas de mensajes, procesamiento de datos y la puesta en marcha de
            modelos de machine learning.
          </p>
        </div>
        <div className="space-y-5 text-[17px] leading-relaxed text-muted">
          <p>
            He trabajado tanto en solitario como en equipo, y en contextos
            distintos: proyectos académicos, un proyecto aplicado a una
            organización real y práctica personal. Por eso, en cada proyecto de
            esta página indico de qué tipo es, si fue individual o en equipo y
            qué parte me corresponde.
          </p>
          <p>
            Prefiero mostrar el código, las pruebas y las decisiones que
            enumerar tecnologías: todo lo que aparece aquí tiene un repositorio
            donde se puede revisar.
          </p>
        </div>
      </div>
    </section>
  );
}
