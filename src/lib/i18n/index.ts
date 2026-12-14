import type { Locale } from "./config";
import type { SiteContent, UiCopy } from "./types";
import { contentEs } from "./content.es";
import { uiEs } from "./ui.es";

const contents: Partial<Record<Locale, SiteContent>> = {
  es: contentEs,
};

const uiCopies: Partial<Record<Locale, UiCopy>> = {
  es: uiEs,
};

export function getContent(locale: Locale): SiteContent {
  return contents[locale] ?? contentEs;
}

export function getUi(locale: Locale): UiCopy {
  return uiCopies[locale] ?? uiEs;
}

export function getProject(locale: Locale, slug: string) {
  return getContent(locale).projects.find((project) => project.slug === slug);
}

export {
  defaultLocale,
  homeAlternates,
  homePath,
  isLocale,
  locales,
  projectAlternates,
  projectPath,
  projectsPath,
  toggleLocalePath,
} from "./config";
export type { Locale } from "./config";
