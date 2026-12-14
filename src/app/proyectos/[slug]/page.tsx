import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectDetail } from "@/components/ProjectDetail";
import { getContent, getProject, getUi, type Locale } from "@/lib/i18n";

type Params = { slug: string };

const locale: Locale = "es";

export function generateStaticParams(): Params[] {
  return getContent(locale).projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(locale, slug);
  if (!project) return {};
  const ui = getUi(locale);
  return {
    title: project.name,
    description: project.tagline,
    alternates: { canonical: `/proyectos/${project.slug}` },
    openGraph: {
      title: `${project.name} — Samuel Puerta Patiño`,
      description: project.tagline,
      url: `/proyectos/${project.slug}`,
      type: "article",
      locale: ui.meta.ogLocale,
    },
  };
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const project = getProject(locale, slug);
  if (!project) notFound();

  return <ProjectDetail locale={locale} project={project} />;
}
