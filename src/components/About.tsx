import type { UiCopy } from "@/lib/i18n/types";
import { SectionHeading } from "./SectionHeading";

export function About({ ui }: { ui: UiCopy }) {
  const { about } = ui;
  return (
    <section
      id="sobre-mi"
      aria-labelledby="sobre-mi-titulo"
      className="mx-auto max-w-[1400px] px-5 py-24 sm:px-10"
    >
      <SectionHeading
        index="01"
        id="sobre-mi-titulo"
        path={about.path}
        title={about.title}
      />
      <p
        data-reveal
        className="max-w-4xl text-2xl leading-snug text-fg sm:text-3xl"
      >
        {about.lead}
      </p>
      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {about.cards.map((c, i) => (
          <div
            key={c.key}
            data-reveal
            style={{ "--d": `${i * 110}ms` } as React.CSSProperties}
          >
            <div data-tilt className="glass h-full p-7">
              <p className="font-mono text-sm text-accent">{c.key}</p>
              <h3 className="mt-3 font-mono text-xl font-semibold text-fg">
                {c.title}
              </h3>
              <p className="mt-3 leading-relaxed text-muted">{c.body}</p>
            </div>
          </div>
        ))}
      </div>
      <p data-reveal className="mt-10 max-w-3xl text-muted">
        {about.outro}
      </p>
    </section>
  );
}
