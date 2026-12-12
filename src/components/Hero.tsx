import Image from "next/image";
import { ArrowDown, ArrowRight, GitBranch } from "lucide-react";
import { links } from "@/lib/data";
import { Typewriter } from "./Typewriter";

const phrases = [
  "backend · APIs · bases de datos",
  "cloud serverless en AWS",
  "automatización e integración",
  "apps móviles con Kotlin",
  "machine learning como servicio",
];

const facts: [string, string][] = [
  ["formación", "Ing. de Sistemas · UdeA (etapa final)"],
  ["trabajo", "Auxiliar de Programación · SIU-UdeA"],
  ["ubicación", "Medellín, Colombia"],
];

export function Hero() {
  return (
    <section
      aria-labelledby="titulo"
      className="mx-auto flex min-h-[100svh] max-w-[1400px] flex-col justify-center px-5 pb-16 pt-32 sm:px-10"
    >
      <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,1fr)_380px] xl:grid-cols-[minmax(0,1fr)_440px] xl:gap-20">
        <div>
          <p
            data-reveal
            className="font-mono text-sm text-accent sm:text-base"
          >
            <span className="text-subtle">samuel@udea:~$</span> whoami
            <span className="sr-only"> — Samuel Puerta Patiño</span>
          </p>

          <h1
            id="titulo"
            data-reveal
            style={{ "--d": "120ms" } as React.CSSProperties}
            className="title-xl mt-5 text-[clamp(2.6rem,5.4vw,5rem)]"
          >
            Construyo software.
            <br />
            <span className="text-accent">Backend primero.</span>
          </h1>

          <p
            data-reveal
            style={{ "--d": "240ms" } as React.CSSProperties}
            className="mt-6 min-h-[2rem] font-mono text-lg text-fg sm:text-2xl"
          >
            <span className="text-accent">›</span>{" "}
            <Typewriter phrases={phrases} />
          </p>

          <p
            data-reveal
            style={{ "--d": "340ms" } as React.CSSProperties}
            className="mt-8 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl"
          >
            Soy Samuel Puerta Patiño. Estudio Ingeniería de Sistemas en la
            Universidad de Antioquia, ya en la etapa final, y trabajo como
            auxiliar de programación en el SIU. Diseño y construyo software con énfasis en backend. Me gusta entender
            bien un problema antes de escribir código: modelar los datos,
            definir la API, automatizar lo repetitivo y dejar el sistema
            probado y fácil de desplegar.
          </p>

          <div
            data-reveal
            style={{ "--d": "440ms" } as React.CSSProperties}
            className="mt-10 flex flex-wrap gap-3 text-base"
          >
            <a
              href="#proyectos"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-accent px-7 py-3.5 font-semibold text-accent-fg shadow-[0_0_40px_-8px_var(--accent)] transition-transform hover:-translate-y-0.5"
            >
              Ver proyectos
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </a>
            <a
              href={links.github}
              target="_blank"
              rel="noreferrer"
              className="glass !rounded-full inline-flex items-center gap-2 px-7 py-3.5 text-fg"
            >
              <GitBranch className="h-4 w-4" aria-hidden="true" />
              GitHub
            </a>
            <a
              href="#contacto"
              className="glass !rounded-full inline-flex items-center px-7 py-3.5 text-fg"
            >
              Contacto
            </a>
          </div>

          <dl
            data-reveal
            style={{ "--d": "540ms" } as React.CSSProperties}
            className="mt-12 grid max-w-2xl gap-x-8 gap-y-2 font-mono text-sm sm:grid-cols-1"
          >
            {facts.map(([k, v]) => (
              <div key={k} className="flex flex-wrap gap-x-3">
                <dt className="w-24 shrink-0 text-accent">{k}:</dt>
                <dd className="text-muted">{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <figure
          data-reveal
          style={{ "--d": "300ms" } as React.CSSProperties}
          className="relative mx-auto hidden w-full max-w-[440px] lg:block"
        >
          <div className="glass !rounded-[28px] p-3" data-tilt>
            <div className="relative aspect-[4/5] overflow-hidden rounded-[20px]">
              <Image
                src="/profile.jpeg"
                alt="Retrato de Samuel Puerta Patiño"
                fill
                sizes="440px"
                priority
                className="object-cover object-top"
              />
              <div aria-hidden="true" className="scanlines pointer-events-none absolute inset-0" />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-center gap-2 p-4 font-mono text-xs text-white/90">
                <span className="pulse-dot h-2 w-2 rounded-full bg-[#5fd38d]" aria-hidden="true" />
                samuel@udea · Medellín
              </div>
              {["left-3 top-3 border-l-2 border-t-2", "right-3 top-3 border-r-2 border-t-2", "left-3 bottom-3 border-b-2 border-l-2", "right-3 bottom-3 border-b-2 border-r-2"].map((c) => (
                <span key={c} aria-hidden="true" className={`absolute h-5 w-5 border-white/70 ${c}`} />
              ))}
            </div>
          </div>

          <span className="glass float-a !rounded-full absolute -left-8 top-16 px-4 py-2 font-mono text-xs text-accent">
            backend
          </span>
          <span className="glass float-b !rounded-full absolute -right-6 top-1/2 px-4 py-2 font-mono text-xs text-accent-2">
            cloud
          </span>
          <span className="glass float-c !rounded-full absolute -left-4 bottom-20 px-4 py-2 font-mono text-xs text-fg">
            ML
          </span>
        </figure>
      </div>

      <a
        href="#cinta"
        className="mx-auto mt-14 hidden items-center gap-2 font-mono text-xs text-subtle transition-colors hover:text-accent sm:inline-flex"
      >
        <ArrowDown className="h-4 w-4 animate-bounce" aria-hidden="true" />
        desplázate
      </a>
    </section>
  );
}
