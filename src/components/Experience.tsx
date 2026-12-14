import { SectionHeading } from "./SectionHeading";
import type { SiteContent, UiCopy } from "@/lib/i18n/types";

export function Experience({
  content,
  ui,
}: {
  content: SiteContent;
  ui: UiCopy;
}) {
  const p = content.appliedProject;
  const { experience } = content;
  return (
    <section
      id="experiencia"
      aria-labelledby="experiencia-titulo"
      className="mx-auto max-w-[1400px] px-5 py-24 sm:px-10"
    >
      <SectionHeading
        index="02"
        id="experiencia-titulo"
        path={ui.experience.path}
        title={ui.experience.title}
        intro={ui.experience.intro}
      />

      <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-14">
        <div>
          <h3 data-reveal className="font-mono text-xs uppercase tracking-widest text-subtle">
            {ui.experience.work}
          </h3>
          <ol className="relative mt-6 space-y-5 border-l border-line pl-8">
            <span
              aria-hidden="true"
              className="absolute -left-px top-0 h-24 w-px bg-gradient-to-b from-accent to-transparent"
            />
            {experience.map((item, i) => (
              <li
                key={item.role + item.org}
                data-reveal
                style={{ "--d": `${i * 120}ms` } as React.CSSProperties}
                className="relative"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[37px] top-7 h-3 w-3 rounded-full bg-accent shadow-[0_0_16px_var(--accent)]"
                />
                <div data-tilt className="glass p-6">
                  <p className="font-mono text-sm text-accent">{item.period}</p>
                  <p className="mt-2 text-xl text-fg">{item.role}</p>
                  <p className="text-sm text-muted">{item.org}</p>
                  {item.detail && (
                    <p className="mt-3 text-sm leading-relaxed text-muted">{item.detail}</p>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div>
          <h3 data-reveal className="font-mono text-xs uppercase tracking-widest text-subtle">
            {ui.experience.applied}
          </h3>
          <article
            data-reveal
            style={{ "--d": "120ms" } as React.CSSProperties}
            className="mt-6"
          >
            <div data-tilt className="glass p-7 sm:p-9">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <p className="font-mono text-sm text-muted">{p.period}</p>
                <span className="rounded-full border border-accent/50 bg-accent/10 px-2.5 py-0.5 font-mono text-[11px] text-accent">
                  {ui.experience.appliedBadge}
                </span>
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-accent-2/50 bg-accent-2/10 px-2.5 py-0.5 font-mono text-[11px] text-accent-2"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <h4 className="mt-4 font-mono text-2xl font-semibold leading-tight tracking-tight text-fg sm:text-3xl">
                {p.title}
              </h4>
              <p className="mt-1 text-sm text-muted">{p.org}</p>
              <p className="mt-5 text-sm leading-relaxed text-muted">{p.nature}</p>
              <p className="mt-4 leading-relaxed text-fg">{p.summary}</p>
              <ul className="mt-4 space-y-2.5 leading-relaxed text-fg">
                {p.points.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span aria-hidden="true" className="font-mono text-accent">›</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <ul className="mt-6 flex flex-wrap gap-2">
                {p.stack.map((t) => (
                  <li
                    key={t}
                    className="rounded-full border border-line bg-black/10 px-2.5 py-0.5 font-mono text-[11px] text-muted"
                  >
                    {t}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-xs text-subtle">{p.note}</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
