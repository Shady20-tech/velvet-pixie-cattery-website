import type { MetadataRoute } from "next";

import { articles, cats } from "@/data";
import { absoluteUrl } from "@/lib/seo";
import { routes, type RouteDefinition } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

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
