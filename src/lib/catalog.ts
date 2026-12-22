export const TRADES = [
  {
    slug: "construction-remodeling",
    name: "Construction & Remodeling",
    short: "Remodeling",
    summary:
      "Kitchens, baths, additions, storm repairs, and whole-home updates for Northwest Louisiana houses.",
  },
  {
    slug: "hvac",
    name: "HVAC",
    short: "HVAC",
    summary:
      "Cooling, heating, humidity control, and emergency no-cool calls across the Red River valley.",
  },
  {
    slug: "electrical",
    name: "Electrical",
    short: "Electrical",
    summary:
      "Panel upgrades, rewiring, storm damage, and safety work for older and newer NWLA homes.",
  },
  {
    slug: "plumbing",
    name: "Plumbing",
    short: "Plumbing",
    summary:
      "Leaks, slab issues, water heaters, freeze repairs, and drain work on clay soils.",
  },
  {
    slug: "roofing",
    name: "Roofing",
    short: "Roofing",
    summary:
      "Storm, wind, hail, leak, and replacement work for humid subtropical roofs.",
  },
] as const;

export const CITIES = [
  {
    slug: "shreveport",
    name: "Shreveport",
    parish: "Caddo",
    parishSlug: "caddo",
    zips: ["71101", "71103", "71104", "71105", "71106", "71107", "71108", "71109", "71115", "71118", "71119", "71129"],
    setting: "the Caddo Parish seat on the west bank of the Red River",
  },
  {
    slug: "bossier-city",
    name: "Bossier City",
    parish: "Bossier",
    parishSlug: "bossier",
    zips: ["71111", "71112"],
    setting: "the east-bank city across the Red River from Shreveport",
  },
  {
    slug: "benton",
    name: "Benton",
    parish: "Bossier",
    parishSlug: "bossier",
    zips: ["71006"],
    setting: "the Bossier Parish seat north of the metro, near lake and timber lots",
  },
  {
    slug: "haughton",
    name: "Haughton",
    parish: "Bossier",
    parishSlug: "bossier",
    zips: ["71037"],
    setting: "the east Bossier Parish town along the I-20 corridor",
  },
  {
    slug: "greenwood",
    name: "Greenwood",
    parish: "Caddo",
    parishSlug: "caddo",
    zips: ["71033"],
    setting: "west Caddo Parish along I-20, with town streets and rural edges",
  },
  {
    slug: "keithville",
    name: "Keithville",
    parish: "Caddo",
    parishSlug: "caddo",
    zips: ["71047"],
    setting: "southwest Caddo Parish, where acreage homes and longer utility runs are common",
  },
  {
    slug: "stonewall",
    name: "Stonewall",
    parish: "DeSoto",
    parishSlug: "desoto",
    zips: ["71078"],
    setting: "DeSoto Parish south of Shreveport, with pasture, timber, and rural housing",
  },
] as const;

export const PARISHES = [
  { slug: "caddo", name: "Caddo", cities: ["shreveport", "greenwood", "keithville"] },
  { slug: "bossier", name: "Bossier", cities: ["bossier-city", "benton", "haughton"] },
  { slug: "desoto", name: "DeSoto", cities: ["stonewall"] },
] as const;

export const URGENCIES = ["Emergency", "Within 1 Week", "Planning"] as const;
export const LEAD_STATUSES = ["new", "routed", "unassigned", "closed"] as const;
export const COVERAGES = ["city", "parish", "nwla"] as const;

export const SLOT_PRICES = {
  city: 29900,
  parish: 39900,
  nwla: 79900,
} as const;

export type TradeSlug = (typeof TRADES)[number]["slug"];
export type CitySlug = (typeof CITIES)[number]["slug"];
export type ParishSlug = (typeof PARISHES)[number]["slug"];
export type Urgency = (typeof URGENCIES)[number];
export type LeadStatus = (typeof LEAD_STATUSES)[number];
export type Coverage = (typeof COVERAGES)[number];

export function getTrade(slug: string) {
  return TRADES.find((trade) => trade.slug === slug);
}

export function getCity(slug: string) {
  return CITIES.find((city) => city.slug === slug);
}

export function getParish(slug: string) {
  return PARISHES.find((parish) => parish.slug === slug);
}

export function cityFromZip(zip: string) {
  return CITIES.find((city) => (city.zips as readonly string[]).includes(zip));
}

export function parishForCity(citySlug: string) {
  return CITIES.find((city) => city.slug === citySlug)?.parishSlug;
}

export const GUIDES = [
  {
    slug: "nwla-remodel-costs",
    title: "Northwest Louisiana Remodel Costs and Humidity Planning",
    trade: "construction-remodeling" as TradeSlug,
    summary:
      "What kitchens, baths, and additions typically involve in Caddo, Bossier, and DeSoto parishes, including moisture and clay-soil notes.",
  },
  {
    slug: "hvac-humidity-season",
    title: "HVAC Humidity Season Guide for Shreveport-Bossier",
    trade: "hvac" as TradeSlug,
    summary:
      "How long cooling seasons, attic heat, and condensate problems show up in NWLA homes, plus freeze-week heating checks.",
  },
  {
    slug: "electrical-older-homes",
    title: "Electrical Safety Guide for Older NWLA Homes",
    trade: "electrical" as TradeSlug,
    summary:
      "Panels, storm damage, and wiring patterns common in mid-century Shreveport, Bossier City, and rural parish houses.",
  },
  {
    slug: "plumbing-clay-and-freeze",
    title: "Plumbing Guide: Clay Soil, Slab Leaks, and Freeze Prep",
    trade: "plumbing" as TradeSlug,
    summary:
      "Why Northwest Louisiana clay, slab foundations, and rare hard freezes create different plumbing calls than milder climates.",
  },
  {
    slug: "roofing-storm-wind",
    title: "Roofing Guide: Storm Wind, Hail, and Humid Summers",
    trade: "roofing" as TradeSlug,
    summary:
      "How Red River valley storms, heat, and algae affect roofs in Shreveport, Bossier City, and the surrounding towns.",
  },
] as const;

export function getGuide(slug: string) {
  return GUIDES.find((guide) => guide.slug === slug);
}
