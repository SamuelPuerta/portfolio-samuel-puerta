import type { Metadata, Viewport } from "next";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BackgroundFX } from "@/components/BackgroundFX";
import { Interactions } from "@/components/Interactions";
import { links, siteUrl } from "@/lib/data";

const title = "Samuel Puerta Patiño — Ingeniería de sistemas y desarrollo de software";
const description =
  "Estudiante de Ingeniería de Sistemas en etapa final (Universidad de Antioquia) y auxiliar de programación en el SIU. Desarrollo de software Full Stack, backend, automatización e integración de sistemas, datos e inteligencia artificial. Proyectos, decisiones técnicas y código en GitHub.";

export const metadata: Metadata = {
  title: { default: title, template: "%s — Samuel Puerta Patiño" },
  description,
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "/" },
  authors: [{ name: "Samuel Puerta Patiño", url: siteUrl }],
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: "Samuel Puerta Patiño",
    type: "website",
    locale: "es_CO",
  },
  twitter: { card: "summary_large_image", title, description },
};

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

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Samuel Puerta Patiño",
  url: siteUrl,
  jobTitle: "Estudiante de Ingeniería de Sistemas",
  affiliation: { "@type": "CollegeOrUniversity", name: "Universidad de Antioquia" },
  address: { "@type": "PostalAddress", addressLocality: "Medellín", addressCountry: "CO" },
  sameAs: [links.github, links.linkedin, links.instagram],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" data-theme="dark" suppressHydrationWarning>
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
          Saltar al contenido
        </a>
        <Header />
        <div className="relative z-10">
          <main id="contenido">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
