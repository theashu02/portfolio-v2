import type { MetadataRoute } from "next";
import { cacheLife } from "next/cache";
import { portfolioData } from "@/data/portfolio";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  cacheLife("max");

  return [
    {
      url: portfolioData.site.canonicalUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
