import type { Locale } from "./config";
import type { SiteContent, UiCopy } from "./types";
import { contentEn } from "./content.en";
import { contentEs } from "./content.es";
import { uiEn } from "./ui.en";
import { uiEs } from "./ui.es";

const contents: Record<Locale, SiteContent> = {
  es: contentEs,
  en: contentEn,
};

const uiCopies: Record<Locale, UiCopy> = {
  es: uiEs,
  en: uiEn,
};

export function getContent(locale: Locale): SiteContent {
  return contents[locale];
}

export function getUi(locale: Locale): UiCopy {
  return uiCopies[locale];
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
  stripLocalePrefix,
  toggleLocalePath,
} from "./config";
export type { Locale } from "./config";
