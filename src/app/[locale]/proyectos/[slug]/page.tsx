import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectDetail } from "@/components/ProjectDetail";
import {
  getContent,
  getProject,
  getUi,
  isLocale,
  projectAlternates,
  projectPath,
  type Locale,
} from "@/lib/i18n";

type Params = { locale: string; slug: string };

export function generateStaticParams(): { locale: Locale; slug: string }[] {
  return getContent("es").projects.map((p) => ({ locale: "es", slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  if (raw !== "es") return {};
  const project = getProject("es", slug);
  if (!project) return {};
  const ui = getUi("es");
  return {
    title: project.name,
    description: project.tagline,
    alternates: {
      canonical: projectPath("es", project.slug),
      languages: projectAlternates(project.slug),
    },
    openGraph: {
      title: `${project.name} — Samuel Puerta Patiño`,
      description: project.tagline,
      url: projectPath("es", project.slug),
      type: "article",
      locale: ui.meta.ogLocale,
      alternateLocale: ["en_US"],
    },
  };
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { locale: raw, slug } = await params;
  if (raw !== "es" || !isLocale(raw)) notFound();
  const project = getProject("es", slug);
  if (!project) notFound();

  return <ProjectDetail locale="es" project={project} />;
}
