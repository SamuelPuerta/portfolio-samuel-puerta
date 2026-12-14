import type { MetadataRoute } from "next";
import { getContent, projectAlternates } from "@/lib/i18n";
import { siteUrl } from "@/lib/site";

function absolute(path: string): string {
  return path === "/" ? siteUrl : `${siteUrl}${path}`;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const { projects } = getContent("es");

  return [
    {
      url: siteUrl,
      changeFrequency: "monthly",
      priority: 1,
      alternates: {
        languages: {
          es: siteUrl,
          en: `${siteUrl}/en`,
        },
      },
    },
    ...projects.map((project) => {
      const paths = projectAlternates(project.slug);
      return {
        url: absolute(paths.es),
        changeFrequency: "monthly" as const,
        priority: 0.7,
        alternates: {
          languages: {
            es: absolute(paths.es),
            en: absolute(paths.en),
          },
        },
      };
    }),
  ];
}
