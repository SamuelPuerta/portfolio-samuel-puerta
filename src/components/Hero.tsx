import Image from "next/image";
import { ArrowDown, ArrowRight, GitBranch } from "lucide-react";
import type { UiCopy } from "@/lib/i18n/types";
import { links } from "@/lib/site";
import { Typewriter } from "./Typewriter";

export function Hero({ ui }: { ui: UiCopy }) {
  const { hero } = ui;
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
            <span className="text-subtle">samuel@udea:~$</span> {hero.whoami}
            <span className="sr-only">{hero.srName}</span>
          </p>

          <h1
            id="titulo"
            data-reveal
            style={{ "--d": "120ms" } as React.CSSProperties}
            className="title-xl mt-5 text-[clamp(2.6rem,5.4vw,5rem)]"
          >
            {hero.title}
            <br />
            <span className="text-accent">{hero.titleAccent}</span>
          </h1>

          <p
            data-reveal
            style={{ "--d": "240ms" } as React.CSSProperties}
            className="mt-6 min-h-[2rem] font-mono text-lg text-fg sm:text-2xl"
          >
            <span className="text-accent">›</span>{" "}
            <Typewriter phrases={hero.phrases} />
          </p>

          <p
            data-reveal
            style={{ "--d": "340ms" } as React.CSSProperties}
            className="mt-8 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl"
          >
            {hero.intro}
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
              {hero.viewProjects}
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
              {hero.contact}
            </a>
          </div>

          <dl
            data-reveal
            style={{ "--d": "540ms" } as React.CSSProperties}
            className="mt-12 grid max-w-2xl gap-x-8 gap-y-2 font-mono text-sm sm:grid-cols-1"
          >
            {hero.facts.map(([k, v]) => (
              <div key={k} className="flex flex-col sm:flex-row sm:gap-x-3">
                <dt className="shrink-0 text-accent sm:w-24">{k}:</dt>
                <dd className="text-muted">{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <figure
          data-reveal
          style={{ "--d": "300ms" } as React.CSSProperties}
          className="relative order-first mx-auto w-full max-w-[250px] sm:max-w-[320px] lg:order-last lg:max-w-[440px]"
        >
          <div className="glass !rounded-[28px] p-3" data-tilt>
            <div className="relative aspect-[4/5] overflow-hidden rounded-[20px]">
              <Image
                src="/profile.jpeg"
                alt={hero.portraitAlt}
                fill
                sizes="(min-width: 1024px) 440px, 320px"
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
                {hero.photoCaption}
              </div>
              {["left-3 top-3 border-l-2 border-t-2", "right-3 top-3 border-r-2 border-t-2", "left-3 bottom-3 border-b-2 border-l-2", "right-3 bottom-3 border-b-2 border-r-2"].map((c) => (
                <span key={c} aria-hidden="true" className={`absolute h-5 w-5 border-white/70 ${c}`} />
              ))}
            </div>
          </div>

          <span className="glass float-a !rounded-full absolute left-2 top-10 sm:-left-8 sm:top-16 px-4 py-2 font-mono text-xs text-accent">
            {hero.chips.stack}
          </span>
          <span className="glass float-b !rounded-full absolute right-2 top-1/2 sm:-right-6 px-4 py-2 font-mono text-xs text-accent-2">
            {hero.chips.cloud}
          </span>
          <span className="glass float-c !rounded-full absolute left-2 bottom-16 sm:-left-4 sm:bottom-20 px-4 py-2 font-mono text-xs text-fg">
            {hero.chips.data}
          </span>
        </figure>
      </div>

      <a
        href="#cinta"
        className="mx-auto mt-14 hidden items-center gap-2 font-mono text-xs text-subtle transition-colors hover:text-accent sm:inline-flex"
      >
        <ArrowDown className="h-4 w-4 animate-bounce" aria-hidden="true" />
        {hero.scroll}
      </a>
    </section>
  );
}
