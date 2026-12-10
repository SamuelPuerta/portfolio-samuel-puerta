import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, GitBranch } from "lucide-react";
import { ModeBadge, Tag } from "@/components/Tag";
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

function Block({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="grid gap-4 border-t border-line py-8 lg:grid-cols-[200px_1fr] lg:gap-10">
      <h2 className="font-mono text-xs uppercase tracking-widest text-subtle">
        {title}
      </h2>
      <div className="max-w-3xl leading-relaxed text-fg">{children}</div>
    </section>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span aria-hidden="true" className="text-accent">
            –
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(index + 1) % projects.length];

  return (
    <article className="mx-auto max-w-6xl px-5 pb-24 pt-10 sm:px-8 sm:pt-14">
      <Link
        href="/#proyectos"
        className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Todos los proyectos
      </Link>

      <header className="mt-8">
        <div className="flex flex-wrap items-center gap-3">
          <ModeBadge mode={project.mode} />
          <span className="font-mono text-xs text-subtle">
            {project.year} · {project.status}
          </span>
        </div>
        <h1 className="mt-5 font-serif text-4xl tracking-tight text-fg sm:text-5xl">
          {project.name}
        </h1>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted">
          {project.tagline}
        </p>
        <p className="mt-3 text-sm text-subtle">
          {project.kind}
          {project.modeNote ? ` · ${project.modeNote}` : ""}
        </p>
        <div className="mt-7 flex flex-wrap gap-3 text-sm">
          <a
            href={project.repo}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 bg-accent px-5 py-2.5 font-medium text-accent-fg transition-opacity hover:opacity-90"
          >
            <GitBranch className="h-4 w-4" aria-hidden="true" />
            Repositorio
          </a>
          {project.demo && (
            <a
              href={project.demo.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 border border-subtle px-5 py-2.5 text-fg transition-colors hover:border-accent hover:text-accent"
            >
              {project.demo.label}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
          {project.docs?.map((d) => (
            <a
              key={d.href}
              href={d.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 border border-subtle px-5 py-2.5 text-fg transition-colors hover:border-accent hover:text-accent"
            >
              {d.label}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          ))}
        </div>
      </header>

      <div className="mt-12">
        <Block title="Contexto y problema">
          <p>{project.problem}</p>
        </Block>
        <Block title="Solución">
          <BulletList items={project.solution} />
        </Block>
        {project.image && (
          <section className="border-t border-line py-8">
            <figure>
              <div className="overflow-hidden border border-line bg-[#111]">
                <Image
                  src={project.image.src}
                  alt={project.image.alt}
                  width={project.image.width}
                  height={project.image.height}
                  sizes="(min-width: 1152px) 1088px, 100vw"
                  className="h-auto w-full"
                />
              </div>
              <figcaption className="mt-3 text-xs text-subtle">
                {project.image.caption}
              </figcaption>
            </figure>
          </section>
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

      <nav
        aria-label="Siguiente proyecto"
        className="mt-6 border-t border-line pt-8"
      >
        <Link
          href={`/proyectos/${next.slug}`}
          className="group inline-flex flex-col gap-1"
        >
          <span className="font-mono text-xs text-subtle">Siguiente proyecto</span>
          <span className="inline-flex items-center gap-2 font-serif text-2xl text-fg transition-colors group-hover:text-accent">
            {next.name}
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </span>
        </Link>
      </nav>
    </article>
  );
}
