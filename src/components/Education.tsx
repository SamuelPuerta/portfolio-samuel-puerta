import { SectionHeading } from "./SectionHeading";
import { education } from "@/lib/data";

export function Education() {
  return (
    <section
      id="formacion"
      aria-labelledby="formacion-titulo"
      className="mx-auto max-w-6xl px-5 py-16 sm:px-8"
    >
      <SectionHeading index="05" id="formacion-titulo" title="Formación" />
      <ol className="divide-y divide-line border-y border-line">
        {education.map((item) => (
          <li
            key={item.role + item.org}
            className="grid gap-1 py-5 sm:grid-cols-[200px_1fr] sm:gap-8"
          >
            <p className="font-mono text-sm text-muted">{item.period}</p>
            <div>
              <p className="text-lg text-fg">{item.role}</p>
              <p className="text-sm text-muted">{item.org}</p>
              {item.detail && (
                <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted">
                  {item.detail}
                </p>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
