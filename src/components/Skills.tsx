import { SectionHeading } from "./SectionHeading";
import { projects, skillAreas } from "@/lib/data";
import Link from "next/link";

const slugByShort = new Map(projects.map((p) => [p.short, p.slug]));

export function Skills() {
  return (
    <section
      id="habilidades"
      aria-labelledby="habilidades-titulo"
      className="mx-auto max-w-6xl px-5 py-16 sm:px-8"
    >
      <SectionHeading
        index="04"
        id="habilidades-titulo"
        title="Habilidades"
        intro="Organizadas por área y ligadas a los proyectos donde las usé. Cuando el uso fue puntual o introductorio, lo indico."
      />
      <div className="grid gap-x-12 gap-y-10 md:grid-cols-2">
        {skillAreas.map((area) => (
          <div key={area.area}>
            <h3 className="font-serif text-xl tracking-tight text-fg">
              {area.area}
            </h3>
            <p className="mt-1 text-sm text-muted">{area.description}</p>
            <dl className="mt-4 divide-y divide-line border-y border-line">
              {area.skills.map((s) => (
                <div
                  key={s.name}
                  className="grid gap-1 py-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] sm:gap-4"
                >
                  <dt className="text-sm text-fg">
                    {s.name}
                    {s.note && (
                      <span className="ml-2 font-mono text-[11px] text-subtle">
                        {s.note}
                      </span>
                    )}
                  </dt>
                  <dd className="text-sm text-muted">
                    {s.usedIn.map((label, i) => {
                      const slug = slugByShort.get(label);
                      return (
                        <span key={label}>
                          {i > 0 && ", "}
                          {slug ? (
                            <Link
                              href={`/proyectos/${slug}`}
                              className="prose-link"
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
        ))}
      </div>
    </section>
  );
}
