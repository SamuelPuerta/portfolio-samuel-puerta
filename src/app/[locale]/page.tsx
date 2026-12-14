import { notFound } from "next/navigation";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { About } from "@/components/About";
import { Experience } from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { Education } from "@/components/Education";
import { Contact } from "@/components/Contact";
import { getContent, getUi, isLocale, locales } from "@/lib/i18n";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw;
  const ui = getUi(locale);
  const content = getContent(locale);

  return (
    <>
      <Hero ui={ui} />
      <Marquee ui={ui} />
      <About ui={ui} />
      <Experience content={content} ui={ui} />
      <Projects content={content} ui={ui} locale={locale} />
      <Skills content={content} ui={ui} locale={locale} />
      <Education content={content} ui={ui} />
      <Contact ui={ui} />
    </>
  );
}
