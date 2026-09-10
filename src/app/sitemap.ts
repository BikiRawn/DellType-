import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";
import { agents } from "@/data/agents";
import { useCases } from "@/data/use-cases";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes = [
    "",
    "/product",
    "/agents",
    "/use-cases",
    "/pricing",
    "/resources",
    "/resources/blog",
    "/resources/case-studies",
    "/about",
    "/contact",
  ];

  const routes: MetadataRoute.Sitemap = staticRoutes.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.7,
  }));

  for (const agent of agents) {
    routes.push({
      url: `${SITE_URL}/agents/${agent.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    });
  }

  for (const useCase of useCases) {
    routes.push({
      url: `${SITE_URL}/use-cases/${useCase.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    });
  }

  return routes;
}
