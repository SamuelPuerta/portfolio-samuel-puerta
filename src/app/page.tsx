import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { About } from "@/components/About";
import { Experience } from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { Education } from "@/components/Education";
import { Contact } from "@/components/Contact";
import { getContent, getUi, type Locale } from "@/lib/i18n";

export default function Home() {
  const locale: Locale = "es";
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
