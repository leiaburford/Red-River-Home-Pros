import { headers } from "next/headers";

export const DEFAULT_SITE_NAME = "Red River Home Pros";
export const DEFAULT_SITE_URL = "https://redriverhomepros.com";

export const ORGANIZATION_SAME_AS = [
  "https://bsky.app/profile/redriverhomepros.com",
  "https://medium.com/@redriverhomepros",
  "https://redriverhomepros.substack.com",
  "https://substack.com/@redriverhomepros",
  "https://www.pinterest.com/redriverhomepros/",
] as const;

export const FOLLOW_LINKS = [
  { label: "Bluesky", href: "https://bsky.app/profile/redriverhomepros.com" },
  { label: "Medium", href: "https://medium.com/@redriverhomepros" },
  { label: "Substack", href: "https://redriverhomepros.substack.com" },
  { label: "Pinterest", href: "https://www.pinterest.com/redriverhomepros/" },
] as const;

export function getSiteName() {
  return process.env.SITE_NAME?.trim() || DEFAULT_SITE_NAME;
}

export function normalizeSiteUrl(value: string) {
  const trimmed = value.trim().replace(/\/$/, "");
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) return trimmed;
  return `https://${trimmed}`;
}

export function getConfiguredSiteUrl() {
  const fromEnv =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() || process.env.SITE_URL?.trim() || "";
  return fromEnv ? normalizeSiteUrl(fromEnv) : "";
}

export async function getSiteUrl() {
  const configured = getConfiguredSiteUrl();
  if (configured) return configured;
  try {
    const headerStore = await headers();
    const host =
      headerStore.get("x-forwarded-host")?.split(",")[0]?.trim() ||
      headerStore.get("host")?.trim() ||
      "";
    if (host) {
      const proto = headerStore.get("x-forwarded-proto")?.split(",")[0]?.trim() || "https";
      return normalizeSiteUrl(`${proto}://${host}`);
    }
  } catch {
    // headers() is unavailable during some static generation paths.
  }
  return DEFAULT_SITE_URL;
}

export function absoluteUrl(siteUrl: string, path: string) {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${siteUrl.replace(/\/$/, "")}${normalizedPath}`;
}
