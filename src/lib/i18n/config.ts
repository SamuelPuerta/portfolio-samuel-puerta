export const locales = ["es", "en"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "es";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** Ruta de la portada: "/" para español, "/en" para inglés. */
export function homePath(locale: Locale): string {
  return locale === "en" ? "/en" : "/";
}

/** Ruta del listado de proyectos: "/proyectos" o "/en/projects". */
export function projectsPath(locale: Locale): string {
  return locale === "en" ? "/en/projects" : "/proyectos";
}

/** Ruta de la ficha de un proyecto. */
export function projectPath(locale: Locale, slug: string): string {
  return `${projectsPath(locale)}/${slug}`;
}

/** Rutas equivalentes de la portada para hreflang y sitemap. */
export const homeAlternates = { es: "/", en: "/en" } as const;

/** Rutas equivalentes de una ficha de proyecto para hreflang y sitemap. */
export function projectAlternates(slug: string) {
  return { es: `/proyectos/${slug}`, en: `/en/projects/${slug}` } as const;
}

/**
 * El rewrite de español expone /es internamente en usePathname.
 * Esta función devuelve la ruta visible equivalente.
 */
export function stripLocalePrefix(pathname: string): string {
  if (pathname === "/es") return "/";
  if (pathname.startsWith("/es/")) return pathname.slice(3);
  return pathname;
}

/**
 * Devuelve la ruta equivalente en el otro idioma conservando la página.
 * Ejemplo: /proyectos/x -> /en/projects/x y /en -> /.
 */
export function toggleLocalePath(pathname: string, target: Locale): string {
  const clean = stripLocalePrefix(pathname).replace(/\/+$/, "") || "/";
  const isEnglish = clean === "/en" || clean.startsWith("/en/");
  let rest = isEnglish ? clean.slice(3) || "/" : clean;

  if (isEnglish) {
    rest = rest.replace(/^\/projects(?=\/|$)/, "/proyectos");
  }

  if (target === "en") {
    rest = rest.replace(/^\/proyectos(?=\/|$)/, "/projects");
    return rest === "/" ? "/en" : `/en${rest}`;
  }

  return rest === "/en" ? "/" : rest;
}
