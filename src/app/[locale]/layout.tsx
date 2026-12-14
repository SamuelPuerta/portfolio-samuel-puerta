import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import "@fontsource-variable/jetbrains-mono";
import "../globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BackgroundFX } from "@/components/BackgroundFX";
import { Interactions } from "@/components/Interactions";
import { getUi, isLocale, homePath, locales } from "@/lib/i18n";
import { links, siteUrl } from "@/lib/site";

type LocaleParams = { locale: string };

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<LocaleParams>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  if (!isLocale(raw)) return {};
  const ui = getUi(raw);

  return {
    metadataBase: new URL(siteUrl),
    title: { default: ui.meta.title, template: "%s — Samuel Puerta Patiño" },
    description: ui.meta.description,
    alternates: {
      canonical: homePath(raw),
      languages: { es: "/", en: "/en" },
    },
    authors: [{ name: "Samuel Puerta Patiño", url: siteUrl }],
    openGraph: {
      title: ui.meta.title,
      description: ui.meta.description,
      url: homePath(raw),
      siteName: "Samuel Puerta Patiño",
      type: "website",
      locale: ui.meta.ogLocale,
      alternateLocale: raw === "es" ? ["en_US"] : ["es_CO"],
    },
    twitter: {
      card: "summary_large_image",
      title: ui.meta.title,
      description: ui.meta.description,
    },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#07090b" },
    { media: "(prefers-color-scheme: light)", color: "#f4f6f3" },
  ],
};

/*
 * Se ejecuta antes del primer pintado: usa el tema guardado y, si no hay,
 * el oscuro (sin mirar la preferencia del sistema operativo).
 */
const themeScript = `(function(){var t="dark";try{var s=localStorage.getItem("theme");if(s==="light"||s==="dark")t=s}catch(e){}document.documentElement.setAttribute("data-theme",t);document.documentElement.classList.add("js")})();`;

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<LocaleParams>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw;
  const ui = getUi(locale);

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Samuel Puerta Patiño",
    url: siteUrl,
    jobTitle: ui.meta.jobTitle,
    affiliation: {
      "@type": "CollegeOrUniversity",
      name: "Universidad de Antioquia",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Medellín",
      addressCountry: "CO",
    },
    sameAs: [links.github, links.linkedin, links.instagram],
    knowsLanguage: ["es", "en"],
  };

  return (
    <html lang={locale} data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-bg text-fg antialiased selection:bg-accent/30">
        <div className="scroll-progress" aria-hidden="true" />
        <div className="aurora" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <BackgroundFX />
        <div className="cursor-glow" aria-hidden="true" />
        <Interactions />
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-fg"
        >
          {ui.skipToContent}
        </a>
        <Header locale={locale} ui={ui} />
        <div className="relative z-10">
          <main id="contenido">{children}</main>
          <Footer ui={ui} />
        </div>
      </body>
    </html>
  );
}
