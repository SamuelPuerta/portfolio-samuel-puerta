import { SectionHeading } from "./SectionHeading";
import type { SiteContent, UiCopy } from "@/lib/i18n/types";

export function Education({
  content,
  ui,
}: {
  content: SiteContent;
  ui: UiCopy;
}) {
  const { education } = content;

  return (
    <section
      id="formacion"
      aria-labelledby="formacion-titulo"
      className="mx-auto max-w-[1400px] px-5 py-24 sm:px-10"
    >
      <SectionHeading
        index="05"
        id="formacion-titulo"
        path={ui.education.path}
        title={ui.education.title}
      />
      <ol className="grid gap-5 lg:grid-cols-3">
        {education.map((item, i) => (
          <li
            key={item.role + item.org}
            data-reveal
            style={{ "--d": `${i * 110}ms` } as React.CSSProperties}
          >
            <div data-tilt className="glass h-full p-7">
              <p className="font-mono text-sm text-accent">{item.period}</p>
              <p className="mt-3 font-mono text-xl font-semibold leading-snug text-fg">
                {item.role}
              </p>
              <p className="mt-1 text-sm text-muted">{item.org}</p>
              {item.detail && (
                <p className="mt-4 text-sm leading-relaxed text-muted">{item.detail}</p>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
