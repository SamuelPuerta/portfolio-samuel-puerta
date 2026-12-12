import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, GitBranch, Info, Play } from "lucide-react";
import { LiveBadge, ModeBadge, Tag } from "@/components/Tag";
import { getProject, projects } from "@/lib/data";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.name,
    description: project.tagline,
    alternates: { canonical: `/proyectos/${project.slug}` },
    openGraph: {
      title: `${project.name} — Samuel Puerta Patiño`,
      description: project.tagline,
      url: `/proyectos/${project.slug}`,
      type: "article",
      locale: "es_CO",
    },
  };
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section data-reveal className="glass p-7 sm:p-10">
      <div className="grid gap-5 lg:grid-cols-[210px_1fr] lg:gap-12">
        <h2 className="font-mono text-sm text-accent">
          <span className="text-subtle">##</span> {title}
        </h2>
        <div className="max-w-3xl text-[17px] leading-relaxed text-fg">{children}</div>
      </div>
    </section>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3.5">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span aria-hidden="true" className="font-mono text-accent">›</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(index + 1) % projects.length];
  const tall = !!project.image && project.image.height > project.image.width;

  return (
    <article className="mx-auto max-w-[1400px] px-5 pb-28 pt-32 sm:px-10">
      <Link
        href="/#proyectos"
        className="glass !rounded-full inline-flex items-center gap-2 px-4 py-2 text-sm text-muted hover:text-accent"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Todos los proyectos
      </Link>

      <header className="mt-10">
        <div data-reveal className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-sm text-accent">~/proyectos/{project.slug}</span>
          <ModeBadge mode={project.mode} />
          {project.platform && <Tag>{project.platform}</Tag>}
          {project.demo && <LiveBadge>Demo en línea</LiveBadge>}
        </div>
        <h1
          data-reveal
          style={{ "--d": "100ms" } as React.CSSProperties}
          className="title-xl mt-5 text-fg text-[clamp(2.8rem,8vw,7rem)]"
        >
          {project.name}
        </h1>
        <p
          data-reveal
          style={{ "--d": "200ms" } as React.CSSProperties}
          className="mt-6 max-w-3xl text-xl leading-relaxed text-muted sm:text-2xl"
        >
          {project.tagline}
        </p>
        <p
          data-reveal
          style={{ "--d": "260ms" } as React.CSSProperties}
          className="mt-4 font-mono text-xs text-subtle"
        >
          {project.kind} · {project.year} · {project.status}
          {project.modeNote ? ` · ${project.modeNote}` : ""}
        </p>
        <div
          data-reveal
          style={{ "--d": "320ms" } as React.CSSProperties}
          className="mt-8 flex flex-wrap gap-3 text-base"
        >
          {project.demo && (
            <a
              href={project.demo.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-semibold text-accent-fg shadow-[0_0_40px_-10px_var(--accent)] transition-transform hover:-translate-y-0.5"
            >
              <Play className="h-4 w-4" aria-hidden="true" />
              {project.demo.label}
            </a>
          )}
          <a
            href={project.repo}
            target="_blank"
            rel="noreferrer"
            className={`inline-flex items-center gap-2 rounded-full px-6 py-3 ${
              project.demo
                ? "glass !rounded-full text-fg"
                : "bg-accent font-semibold text-accent-fg shadow-[0_0_40px_-10px_var(--accent)] transition-transform hover:-translate-y-0.5"
            }`}
          >
            <GitBranch className="h-4 w-4" aria-hidden="true" />
            Repositorio
          </a>
          {project.docs?.map((d) => (
            <a
              key={d.href}
              href={d.href}
              target="_blank"
              rel="noreferrer"
              className="glass !rounded-full inline-flex items-center gap-2 px-6 py-3 text-fg"
            >
              {d.label}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          ))}
        </div>
        {project.demoNote && (
          <p
            data-reveal
            className="glass mt-6 flex max-w-3xl gap-3 p-4 text-sm leading-relaxed text-muted"
          >
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent-2" aria-hidden="true" />
            {project.demoNote}
          </p>
        )}
      </header>

      <div className="mt-14 space-y-5">
        <Block title="Contexto y problema">
          <p>{project.problem}</p>
        </Block>
        <Block title="Solución">
          <BulletList items={project.solution} />
        </Block>
        {project.screenshots && project.screenshots.length > 0 && (
          <section data-reveal className="glass p-6 sm:p-10">
            <h2 className="font-mono text-sm text-accent">
              <span className="text-subtle">##</span> Así se ve
            </h2>
            <div className="mt-8 flex flex-wrap items-start justify-center gap-8">
              {project.screenshots.map((shot) => (
                <figure key={shot.src} className="w-full max-w-[280px]">
                  <div className="overflow-hidden rounded-[26px] border border-white/15 bg-black shadow-[0_28px_70px_-24px_rgba(0,0,0,0.7)]">
                    <Image
                      src={shot.src}
                      alt={shot.alt}
                      width={shot.width}
                      height={shot.height}
                      sizes="280px"
                      className="h-auto w-full"
                    />
                  </div>
                  <figcaption className="mt-4 text-center font-mono text-xs text-subtle">
                    {shot.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}
        {project.image && (
          <figure data-reveal className="glass p-4 sm:p-6">
            <div
              className={`mx-auto overflow-hidden rounded-2xl border border-line/70 ${
                tall ? "max-w-[560px] bg-[#f4f4f2]" : "bg-[#111]"
              }`}
            >
              <Image
                src={project.image.src}
                alt={project.image.alt}
                width={project.image.width}
                height={project.image.height}
                sizes={tall ? "560px" : "(min-width: 1400px) 1300px, 100vw"}
                className="h-auto w-full"
              />
            </div>
            <figcaption className="mt-4 text-center font-mono text-xs text-subtle">
              {project.image.caption}
            </figcaption>
          </figure>
        )}
        <Block title="Mi contribución">
          <BulletList items={project.contribution} />
        </Block>
        <Block title="Decisiones técnicas">
          <BulletList items={project.decisions} />
        </Block>
        <Block title="Tecnologías">
          <ul className="flex flex-wrap gap-2">
            {project.stack.map((t) => (
              <li key={t}>
                <Tag>{t}</Tag>
              </li>
            ))}
          </ul>
        </Block>
        <Block title="Evidencia">
          <BulletList items={project.evidence} />
        </Block>
        <Block title="Límites y mejoras">
          <BulletList items={project.improvements} />
        </Block>
      </div>

      <nav aria-label="Siguiente proyecto" data-reveal className="mt-14">
        <Link href={`/proyectos/${next.slug}`} className="glass group block p-8 sm:p-10">
          <span className="font-mono text-xs text-subtle">Siguiente proyecto</span>
          <span className="title-xl mt-2 flex items-center gap-3 text-[clamp(1.8rem,4vw,3.2rem)] text-fg transition-colors group-hover:text-accent">
            {next.name}
            <ArrowRight className="h-8 w-8 transition-transform group-hover:translate-x-2" aria-hidden="true" />
          </span>
        </Link>
      </nav>
    </article>
  );
}
