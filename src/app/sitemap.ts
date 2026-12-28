import type { MetadataRoute } from "next";
import { CITIES, GUIDES, TRADES } from "@/lib/catalog";
import { getConfiguredSiteUrl, DEFAULT_SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getConfiguredSiteUrl() || DEFAULT_SITE_URL;
  const now = new Date();
  const paths = [
    "/",
    "/about",
    "/services",
    "/guides",
    "/contractors",
    "/privacy",
    "/terms",
    ...TRADES.map((trade) => `/services/${trade.slug}`),
    ...TRADES.flatMap((trade) => CITIES.map((city) => `/services/${trade.slug}/${city.slug}`)),
    ...GUIDES.map((guide) => `/guides/${guide.slug}`),
  ];
  return paths.map((path) => ({
    url: `${siteUrl}${path === "/" ? "" : path}`,
    lastModified: now,
    changeFrequency: path.startsWith("/services/") ? "weekly" : "monthly",
    priority: path === "/" ? 1 : path.split("/").length > 3 ? 0.8 : 0.6,
  }));
}
