import type { MetadataRoute } from "next";

import { getArticles, getCats } from "@/lib/cms";
import { absoluteUrl } from "@/lib/seo";
import { routes, type RouteDefinition } from "@/lib/site";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const lastModified = new Date();
  const [cats, articles] = await Promise.all([getCats(), getArticles()]);

  const detailRoutes: RouteDefinition[] = [
    ...cats.map((cat) => ({
      path: `/kings-and-queens/${cat.slug}`,
      label: cat.callName,
      priority: 0.7,
      changeFrequency: "monthly" as const,
    })),
    ...articles.map((article) => ({
      path: `/care-guides/${article.slug}`,
      label: article.title,
      priority: 0.6,
      changeFrequency: "monthly" as const,
    })),
  ];

  return [...routes, ...detailRoutes].map((route) => ({
    url: absoluteUrl(route.path),
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
