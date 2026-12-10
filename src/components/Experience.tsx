import { SectionHeading } from "./SectionHeading";
import { appliedProject, experience } from "@/lib/data";

export function Experience() {
  const p = appliedProject;
  return (
    <section
      id="experiencia"
      aria-labelledby="experiencia-titulo"
      className="mx-auto max-w-6xl px-5 py-16 sm:px-8"
    >
      <SectionHeading
        index="02"
        id="experiencia-titulo"
        title="Experiencia"
        intro="Separo la experiencia laboral de los proyectos aplicados y de los académicos, que aparecen más abajo."
      />

      <h3 className="font-mono text-xs uppercase tracking-widest text-subtle">
        Experiencia laboral
      </h3>
      <ol className="mt-4 divide-y divide-line border-y border-line">
        {experience.map((item) => (
          <li
            key={item.role + item.org}
            className="grid gap-1 py-5 sm:grid-cols-[200px_1fr] sm:gap-8"
          >
            <p className="font-mono text-sm text-muted">{item.period}</p>
            <div>
              <p className="text-lg text-fg">{item.role}</p>
              <p className="text-sm text-muted">{item.org}</p>
              {item.detail && (
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {item.detail}
                </p>
              )}
            </div>
          </li>
        ))}
      </ol>

      <h3 className="mt-14 font-mono text-xs uppercase tracking-widest text-subtle">
        Proyecto aplicado a una organización
      </h3>
      <article className="mt-4 border border-line bg-surface p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <p className="font-mono text-sm text-muted">{p.period}</p>
          <span className="inline-block border border-accent/50 px-2 py-0.5 font-mono text-[11px] text-accent">
            Proyecto aplicado
          </span>
        </div>
        <h4 className="mt-3 font-serif text-2xl tracking-tight text-fg">
          {p.title}
        </h4>
        <p className="mt-1 text-sm text-muted">{p.org}</p>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted">
          {p.nature}
        </p>
        <p className="mt-4 max-w-3xl leading-relaxed text-fg">{p.summary}</p>
        <ul className="mt-4 max-w-3xl space-y-2 leading-relaxed text-fg">
          {p.points.map((point) => (
            <li key={point} className="flex gap-3">
              <span aria-hidden="true" className="text-accent">
                –
              </span>
              <span>{point}</span>
            </li>
          ))}
        </ul>
        <ul className="mt-5 flex flex-wrap gap-2">
          {p.stack.map((t) => (
            <li
              key={t}
              className="border border-line px-2 py-0.5 font-mono text-[11px] text-muted"
            >
              {t}
            </li>
          ))}
        </ul>
        <p className="mt-5 text-xs text-subtle">{p.note}</p>
      </article>
    </section>
  );
}
