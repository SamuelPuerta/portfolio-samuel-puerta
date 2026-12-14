import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, GitBranch, Info, Play } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { LiveBadge, ModeBadge, Tag } from "./Tag";
import { projectPath, type Locale } from "@/lib/i18n";
import type { Project, SiteContent, UiCopy } from "@/lib/i18n/types";

function WindowBar({ path, status }: { path: string; status: string }) {
  return (
    <div className="flex items-center gap-3 border-b border-line/70 px-5 py-3">
      <span aria-hidden="true" className="flex gap-1.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/80" />
      </span>
      <span className="truncate font-mono text-xs text-subtle">{path}</span>
      <span className="ml-auto hidden truncate font-mono text-[11px] text-subtle sm:block">
        {status}
      </span>
    </div>
  );
}

function ProjectCard({
  p,
  index,
  large,
  locale,
  ui,
}: {
  p: Project;
  index: number;
  large: boolean;
  locale: Locale;
  ui: UiCopy;
}) {
  const flip = large && index % 2 === 1;
  return (
    <li
      data-reveal
      style={{ "--d": `${(index % 2) * 120}ms` } as React.CSSProperties}
      className={large ? "lg:col-span-2" : ""}
    >
      <article data-tilt className="glass group h-full">
        <WindowBar path={`~/proyectos/${p.slug}`} status={p.status} />
        <div className={large ? "grid lg:grid-cols-[1.15fr_0.85fr]" : ""}>
          <div className={`p-6 sm:p-9 ${flip ? "lg:order-2" : ""}`}>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-sm text-accent">
                {String(index + 1).padStart(2, "0")}
              </span>
              <ModeBadge label={ui.modes[p.mode]} />
              {p.platform && <Tag>{p.platform}</Tag>}
              {p.demo && <LiveBadge>{ui.projects.liveDemo}</LiveBadge>}
            </div>

            <h3 className="title-xl mt-4 text-[clamp(1.9rem,3.4vw,3.2rem)] text-fg">
              <Link
                href={projectPath(locale, p.slug)}
                className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-offset-8"
              >
                {p.name}
              </Link>
            </h3>
            <p className="mt-2 font-mono text-xs text-subtle">
              {p.kind} · {p.year}
            </p>
            <p className="mt-5 text-lg leading-relaxed text-fg">{p.tagline}</p>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              <span className="font-semibold text-fg">{ui.projects.myPart}</span>
              {p.contribution[0]}
            </p>

            {p.demoNote && (
              <p className="mt-4 flex gap-2 rounded-xl border border-line bg-black/10 p-3 text-xs leading-relaxed text-muted">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent-2" aria-hidden="true" />
                {p.demoNote}
              </p>
            )}

            <ul className="mt-6 flex flex-wrap gap-2">
              {p.stack.slice(0, large ? 8 : 6).map((t) => (
                <li key={t}>
                  <Tag>{t}</Tag>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap items-center gap-3 text-sm">
              <span className="inline-flex items-center gap-1 font-semibold text-accent">
                {ui.projects.viewDetail}
                <ArrowUpRight
                  className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
              {p.demo && (
                <a
                  href={p.demo.href}
                  target="_blank"
                  rel="noreferrer"
                  className="relative z-10 inline-flex items-center gap-1.5 rounded-full border border-accent-2/60 px-4 py-1.5 text-accent-2 transition-colors hover:bg-accent-2/10"
                >
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  {p.demo.label}
                </a>
              )}
              <a
                href={p.repo}
                target="_blank"
                rel="noreferrer"
                className="relative z-10 inline-flex items-center gap-1.5 rounded-full border border-subtle px-4 py-1.5 text-muted transition-colors hover:border-accent hover:text-accent"
              >
                <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
                {ui.projects.code}
              </a>
            </div>
          </div>

          {large && (p.screenshots?.length || p.image) && (
            <div
              className={`relative flex min-h-[320px] items-center justify-center overflow-hidden border-t border-line/70 bg-[radial-gradient(circle_at_50%_45%,var(--glow),transparent_70%)] px-6 py-10 lg:min-h-full lg:border-t-0 ${
                flip ? "lg:order-1 lg:border-r" : "lg:border-l"
              }`}
            >
              {p.screenshots?.length ? (
                <div className="flex items-center justify-center gap-4">
                  {p.screenshots.map((shot, k) => (
                    <div
                      key={shot.src}
                      className={`overflow-hidden rounded-[22px] border border-white/15 bg-black shadow-[0_24px_60px_-20px_rgba(0,0,0,0.7)] transition-transform duration-500 group-hover:-translate-y-2 ${
                        p.screenshots!.length > 1
                          ? `w-[150px] sm:w-[170px] ${k === 1 ? "mt-10" : ""}`
                          : "w-[210px] sm:w-[230px]"
                      }`}
                      style={{ transitionDelay: `${k * 60}ms` }}
                    >
                      <Image
                        src={shot.src}
                        alt={shot.alt}
                        width={shot.width}
                        height={shot.height}
                        sizes="230px"
                        className="h-auto w-full"
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <Image
                  src={p.image!.src}
                  alt={p.image!.alt}
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                />
              )}
              <div aria-hidden="true" className="sheen pointer-events-none absolute inset-0" />
            </div>
          )}
        </div>
      </article>
    </li>
  );
}

export function Projects({
  content,
  ui,
  locale,
}: {
  content: SiteContent;
  ui: UiCopy;
  locale: Locale;
}) {
  const { projects, otherProjects } = content;

  return (
    <section
      id="proyectos"
      aria-labelledby="proyectos-titulo"
      className="mx-auto max-w-[1400px] px-5 py-24 sm:px-10"
    >
      <SectionHeading
        index="03"
        id="proyectos-titulo"
        path={ui.projects.path}
        title={ui.projects.title}
        intro={ui.projects.intro}
      />

      <ol className="grid gap-6 lg:grid-cols-2">
        {projects.map((p, i) => (
          <ProjectCard
            key={p.slug}
            p={p}
            index={i}
            large={i < 2}
            locale={locale}
            ui={ui}
          />
        ))}
      </ol>

      <h3
        data-reveal
        className="mt-24 font-mono text-sm uppercase tracking-widest text-subtle"
      >
        <span className="text-accent">$</span> {ui.projects.otherHeading}
      </h3>
      <ul className="mt-6 grid gap-4 lg:grid-cols-2">
        {otherProjects.map((p, i) => (
          <li
            key={p.name}
            data-reveal
            style={{ "--d": `${(i % 2) * 90}ms` } as React.CSSProperties}
          >
            <a
              href={p.href}
              target="_blank"
              rel="noreferrer"
              className="glass group flex h-full flex-col gap-3 p-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-lg font-semibold text-fg transition-colors group-hover:text-accent">
                    {p.name}
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-subtle">{p.area}</p>
                </div>
                <ArrowUpRight
                  className="h-5 w-5 shrink-0 text-subtle transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                  aria-hidden="true"
                />
                <span className="sr-only">{p.demo ? ui.projects.opensDemo : ui.projects.opensRepo}</span>
              </div>
              <p className="text-sm leading-relaxed text-muted">{p.line}</p>
              <div className="mt-auto flex flex-wrap items-center gap-2 pt-1">
                <ModeBadge label={ui.modes[p.mode]} />
                {p.demo && <LiveBadge>{ui.projects.liveDemo}</LiveBadge>}
              </div>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
