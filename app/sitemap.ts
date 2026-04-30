import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site-config";
import { getAllSiteRoutes } from "@/lib/site-pages";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return getAllSiteRoutes().map((route) => ({
    url: new URL(route, siteUrl).toString(),
    lastModified: now,
    changeFrequency: route === "/" ? "daily" : "weekly",
    priority: route === "/" ? 1 : 0.8,
  }));
}

