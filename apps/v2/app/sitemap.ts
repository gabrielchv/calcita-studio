import type { MetadataRoute } from "next";
import { cases } from "@/content/cases";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${site.url}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/servicos`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${site.url}/sobre-nos`, lastModified: now, changeFrequency: "yearly", priority: 0.7 },
    {
      url: `${site.url}/processo-criativo`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.6,
    },
    { url: `${site.url}/contato`, lastModified: now, changeFrequency: "yearly", priority: 0.7 },
  ];

  const caseRoutes: MetadataRoute.Sitemap = cases.map((item) => ({
    url: `${site.url}/servicos/${item.slug}`,
    lastModified: now,
    changeFrequency: "yearly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...caseRoutes];
}
