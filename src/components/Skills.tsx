import Link from "next/link";
import {
  Boxes,
  Brain,
  Code2,
  Database,
  Server,
  Workflow,
} from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { projectPath, type Locale } from "@/lib/i18n";
import type { SiteContent, UiCopy } from "@/lib/i18n/types";

const icons = [Code2, Server, Database, Workflow, Brain, Boxes];

export function Skills({
  content,
  ui,
  locale,
}: {
  content: SiteContent;
  ui: UiCopy;
  locale: Locale;
}) {
  const slugByShort = new Map(
    content.projects.map((p) => [p.short, p.slug]),
  );
  const { skillAreas } = content;

  return (
    <section
      id="habilidades"
      aria-labelledby="habilidades-titulo"
      className="mx-auto max-w-[1400px] px-5 py-24 sm:px-10"
    >
      <SectionHeading
        index="04"
        id="habilidades-titulo"
        path={ui.skills.path}
        title={ui.skills.title}
        intro={ui.skills.intro}
      />
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {skillAreas.map((area, i) => {
          const Icon = icons[i % icons.length];
          return (
            <div
              key={area.area}
              data-reveal
              style={{ "--d": `${(i % 3) * 100}ms` } as React.CSSProperties}
            >
              <div data-tilt className="glass h-full p-7">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-accent/40 bg-accent/10 text-accent">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-mono text-xl font-semibold tracking-tight text-fg">
                    {area.area}
                  </h3>
                </div>
                <p className="mt-3 text-sm text-muted">{area.description}</p>
                <dl className="mt-5 divide-y divide-line/70">
                  {area.skills.map((s) => (
                    <div key={s.name} className="grid gap-1 py-2.5">
                      <dt className="text-sm text-fg">
                        {s.name}
                        {s.note && (
                          <span className="ml-2 font-mono text-[11px] text-subtle">
                            {s.note}
                          </span>
                        )}
                      </dt>
                      <dd className="text-xs text-muted">
                        {s.usedIn.map((label, k) => {
                          const slug = slugByShort.get(label);
                          return (
                            <span key={label}>
                              {k > 0 && ", "}
                              {slug ? (
                                <Link
                                  href={projectPath(locale, slug)}
                                  className="text-accent underline decoration-accent/40 underline-offset-2 hover:decoration-accent"
                                >
                                  {label}
                                </Link>
                              ) : (
                                label
                              )}
                            </span>
                          );
                        })}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
