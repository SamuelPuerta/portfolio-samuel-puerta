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
  return getContent("en").projects.map((p) => ({ locale: "en", slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  if (raw !== "en") return {};
  const project = getProject("en", slug);
  if (!project) return {};
  const ui = getUi("en");
  return {
    title: project.name,
    description: project.tagline,
    alternates: {
      canonical: projectPath("en", project.slug),
      languages: projectAlternates(project.slug),
    },
    openGraph: {
      title: `${project.name} — Samuel Puerta Patiño`,
      description: project.tagline,
      url: projectPath("en", project.slug),
      type: "article",
      locale: ui.meta.ogLocale,
      alternateLocale: ["es_CO"],
    },
  };
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { locale: raw, slug } = await params;
  if (raw !== "en" || !isLocale(raw)) notFound();
  const project = getProject("en", slug);
  if (!project) notFound();

  return <ProjectDetail locale="en" project={project} />;
}
