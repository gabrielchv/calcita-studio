import type { MetadataRoute } from "next";
import { site } from "@/content/site";

/**
 * Paths carry the trailing slash the live WordPress site canonicalises to, so
 * every URL here is already indexed at that exact address.
 */
const routes: { path: string; priority: number }[] = [
  { path: "/", priority: 1 },
  { path: "/servicos/", priority: 0.9 },
  { path: "/sobre-nos/", priority: 0.8 },
  { path: "/processo-criativo/", priority: 0.7 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-04");
  return routes.map((route) => ({
    url: `${site.url}${route.path}`,
    lastModified,
    changeFrequency: "monthly",
    priority: route.priority,
  }));
}
