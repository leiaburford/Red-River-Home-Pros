import { z } from "zod";
import { CITIES, COVERAGES, TRADES, URGENCIES } from "./catalog";

const tradeSlugs = TRADES.map((trade) => trade.slug) as [string, ...string[]];
const citySlugs = CITIES.map((city) => city.slug) as [string, ...string[]];

export const leadSchema = z.object({
  name: z.string().trim().min(2).max(80),
  phone: z
    .string()
    .trim()
    .min(10)
    .max(20)
    .regex(/^[0-9+().\-\s]+$/, "Enter a valid phone number"),
  email: z.string().trim().email().max(120),
  zip: z.string().trim().regex(/^\d{5}$/, "Enter a 5-digit ZIP"),
  city: z.enum(citySlugs),
  trade: z.enum(tradeSlugs),
  details: z.string().trim().min(10).max(2000),
  urgency: z.enum(URGENCIES),
  tcpaConsent: z.literal(true),
  company: z.string().max(0).optional().or(z.literal("")),
  sourcePath: z.string().max(200).optional(),
});

export const contractorCheckoutSchema = z.object({
  businessName: z.string().trim().min(2).max(120),
  contactName: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(120),
  phone: z.string().trim().min(10).max(20),
  trade: z.enum(tradeSlugs),
  coverage: z.enum(COVERAGES),
  city: z.enum(citySlugs).optional(),
  parish: z.enum(["caddo", "bossier", "desoto"]).optional(),
  website: z.string().max(0).optional().or(z.literal("")),
});

export function isSafeWebhookUrl(value: string) {
  try {
    const url = new URL(value);
    if (url.protocol !== "https:") return false;
    const host = url.hostname.toLowerCase();
    if (
      host === "localhost" ||
      host.endsWith(".local") ||
      host === "127.0.0.1" ||
      host === "0.0.0.0" ||
      host === "::1" ||
      host.startsWith("10.") ||
      host.startsWith("192.168.") ||
      host.startsWith("169.254.") ||
      /^172\.(1[6-9]|2\d|3[0-1])\./.test(host)
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}
