import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { ModeBadge, Tag } from "./Tag";
import { otherProjects, projects } from "@/lib/data";

export function Projects() {
  return (
    <section
      id="proyectos"
      aria-labelledby="proyectos-titulo"
      className="mx-auto max-w-6xl px-5 py-16 sm:px-8"
    >
      <SectionHeading
        index="03"
        id="proyectos-titulo"
        title="Proyectos"
        intro="Cinco proyectos explicados con su contexto, mi contribución y sus límites. Todos son académicos; cada uno indica si fue individual o en equipo."
      />

      <ol className="space-y-6">
        {projects.map((p, i) => (
          <li key={p.slug}>
            <article className="group relative grid gap-6 border border-line bg-surface p-6 transition-colors hover:border-accent sm:p-8 lg:grid-cols-[220px_1fr] lg:gap-10">
              <div className="space-y-3">
                <p className="font-mono text-xs text-subtle">
                  {String(i + 1).padStart(2, "0")} · {p.year}
                </p>
                <div className="flex flex-wrap gap-2">
                  <ModeBadge mode={p.mode} />
                </div>
                <p className="text-sm leading-relaxed text-muted">{p.kind}</p>
                <p className="font-mono text-xs text-subtle">{p.status}</p>
              </div>

              <div>
                <h3 className="font-serif text-2xl tracking-tight text-fg">
                  <Link
                    href={`/proyectos/${p.slug}`}
                    className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-offset-8"
                  >
                    {p.name}
                  </Link>
                </h3>
                <p className="mt-3 max-w-2xl leading-relaxed text-fg">
                  {p.tagline}
                </p>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
                  <span className="text-fg">Mi parte: </span>
                  {p.contribution[0]}
                </p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {p.stack.slice(0, 6).map((t) => (
                    <li key={t}>
                      <Tag>{t}</Tag>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 inline-flex items-center gap-1 text-sm text-accent">
                  Ver detalle
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </p>
              </div>
            </article>
          </li>
        ))}
      </ol>

      <h3 className="mt-16 font-mono text-xs uppercase tracking-widest text-subtle">
        Otros proyectos
      </h3>
      <ul className="mt-4 divide-y divide-line border-y border-line">
        {otherProjects.map((p) => (
          <li key={p.name}>
            <a
              href={p.href}
              target="_blank"
              rel="noreferrer"
              className="group grid gap-2 py-5 transition-colors sm:grid-cols-[240px_1fr_auto] sm:gap-8"
            >
              <div>
                <p className="text-fg transition-colors group-hover:text-accent">
                  {p.name}
                </p>
                <p className="mt-1 font-mono text-[11px] text-subtle">
                  {p.area}
                </p>
              </div>
              <p className="text-sm leading-relaxed text-muted">{p.line}</p>
              <div className="flex items-start gap-3">
                <ModeBadge mode={p.mode} />
                <ArrowUpRight
                  className="mt-0.5 h-4 w-4 text-subtle transition-colors group-hover:text-accent"
                  aria-hidden="true"
                />
                <span className="sr-only">(abre el repositorio en GitHub)</span>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
