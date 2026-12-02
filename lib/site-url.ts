import { portfolioData } from "@/data/portfolio";

function normalizeUrl(raw: string): string {
  return raw.replace(/\/+$/, "");
}

/**
 * Resolves the canonical production site URL from environment variables,
 * falling back to portfolioData.site.canonicalUrl for local builds.
 */
export const SITE_URL = normalizeUrl(
  process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : portfolioData.site.canonicalUrl)
);
