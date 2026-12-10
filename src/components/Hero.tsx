import Image from "next/image";
import { ArrowRight, GitBranch } from "lucide-react";
import { links } from "@/lib/data";

export function Hero() {
  return (
    <section
      aria-labelledby="titulo"
      className="mx-auto max-w-6xl px-5 pb-20 pt-16 sm:px-8 sm:pt-24"
    >
      <div className="grid gap-12 lg:grid-cols-[1fr_260px] lg:items-end lg:gap-16">
        <div>
          <p className="font-mono text-sm text-accent">
            Samuel Puerta Patiño · Medellín, Colombia
          </p>
          <h1
            id="titulo"
            className="mt-6 font-serif text-4xl leading-[1.1] tracking-tight text-fg sm:text-6xl"
          >
            Diseño y construyo software, con énfasis en backend.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
            Estudio Ingeniería de Sistemas en la Universidad de Antioquia, ya en
            la etapa final, y trabajo como auxiliar de programación en el SIU.
            Me gusta entender bien un problema antes de escribir código:
            modelar los datos, definir la API, automatizar lo repetitivo y dejar
            el sistema probado y fácil de desplegar. Lo he aplicado en
            servicios backend, arquitecturas serverless en AWS, automatización
            con n8n y modelos de machine learning servidos como API.
          </p>
          <div className="mt-9 flex flex-wrap gap-3 text-sm">
            <a
              href="#proyectos"
              className="inline-flex items-center gap-2 bg-accent px-5 py-2.5 font-medium text-accent-fg transition-opacity hover:opacity-90"
            >
              Ver proyectos
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={links.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 border border-subtle px-5 py-2.5 text-fg transition-colors hover:border-accent hover:text-accent"
            >
              <GitBranch className="h-4 w-4" aria-hidden="true" />
              GitHub
            </a>
            <a
              href="#contacto"
              className="inline-flex items-center border border-subtle px-5 py-2.5 text-fg transition-colors hover:border-accent hover:text-accent"
            >
              Contacto
            </a>
          </div>
        </div>

        <figure className="hidden lg:block">
          <div className="relative aspect-[4/5] overflow-hidden border border-line bg-surface">
            <Image
              src="/profile.jpeg"
              alt="Retrato de Samuel Puerta Patiño"
              fill
              sizes="260px"
              priority
              className="object-cover object-top"
            />
          </div>
        </figure>
      </div>
    </section>
  );
}
