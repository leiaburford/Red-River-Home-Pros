import type { Metadata } from "next";
import { CITIES, GUIDES, TRADES, type CitySlug, type TradeSlug } from "@/lib/catalog";

export const SEO_BRAND = "Red River Home Pros";

type SeoCopy = {
  title: string;
  description: string;
};

const SERVICE_SEO: Record<TradeSlug, { phrase: string; details: string; hubDetails: string }> = {
  "construction-remodeling": {
    phrase: "General Contractor",
    details: "remodeling, additions, and home repairs",
    hubDetails: "remodeling and repairs",
  },
  hvac: {
    phrase: "Air Conditioning & HVAC",
    details: "cooling, heating, and system replacement",
    hubDetails: "cooling and heating",
  },
  electrical: {
    phrase: "Electricians",
    details: "panel upgrades, rewiring, and electrical repairs",
    hubDetails: "panel upgrades and repairs",
  },
  plumbing: {
    phrase: "Plumbers",
    details: "leaks, drains, and water heaters",
    hubDetails: "leaks and drains",
  },
  roofing: {
    phrase: "Roofing Company",
    details: "roof repairs, leaks, and replacement",
    hubDetails: "leaks and repairs",
  },
  "water-damage-restoration": {
    phrase: "Water Damage Restoration",
    details: "water extraction, cleanup, and mold removal",
    hubDetails: "extraction and mold removal",
  },
  "tree-removal": {
    phrase: "Tree Service & Removal",
    details: "removal, trimming, and storm cleanup",
    hubDetails: "removal and storm cleanup",
  },
  "pest-control": {
    phrase: "Pest Control",
    details: "termites, mosquitoes, and household pests",
    hubDetails: "termites and household pests",
  },
  "fencing-concrete": {
    phrase: "Fence Companies",
    details: "privacy fences, driveways, and patios",
    hubDetails: "privacy fences and patios",
  },
};

const PAGE_OVERRIDES: Record<string, SeoCopy> = {
  "/": {
    title: "Northwest Louisiana Home Services | Red River Home Pros",
    description:
      "Find home services in Northwest Louisiana, including Shreveport and Bossier City, for repairs and remodeling. Compare free quotes from local pros.",
  },
  "/services/pest-control/shreveport": {
    title: "Pest Control in Shreveport, LA | Red River Home Pros",
    description:
      "Looking for pest control near you in Shreveport, LA? Find help with termites, mosquitoes, ants, and roaches. Compare free quotes from local pros.",
  },
  "/services/hvac/shreveport": {
    title: "Heating Contractor in Shreveport, LA | Red River Home Pros",
    description:
      "Find a heating contractor in Shreveport, LA for furnace installation, heater repairs, and air conditioning. Compare free quotes from local pros.",
  },
  "/services/fencing-concrete/shreveport": {
    title: "Fencing Companies in Shreveport, LA | Red River Home Pros",
    description:
      "Find fencing companies in Shreveport, LA for privacy fences, fence installation, driveways, patios, and concrete work. Compare free quotes from local pros.",
  },
  "/services/roofing/shreveport": {
    title: "Roof Repair in Shreveport, LA | Red River Home Pros",
    description:
      "Need roof repair in Shreveport, LA? Find roofing companies for leaks, wind and hail damage, and full roof replacement. Compare free quotes from local pros.",
  },
  "/services/hvac/keithville": {
    title: "Air Conditioning in Keithville, LA | Red River Home Pros",
    description:
      "Find air conditioning help in Keithville, LA for replacement systems, cooling problems, and home heating needs. Compare free quotes from local pros.",
  },
  "/services/hvac/bossier-city": {
    title: "Air Conditioning Service in Bossier City, LA",
    description:
      "Need air conditioning service in Bossier City, LA? Find pros for AC repairs, HVAC maintenance, and heat pumps. Compare free quotes from local pros.",
  },
  "/services/tree-removal/shreveport": {
    title: "Tree Removal Services in Shreveport, LA",
    description:
      "Find tree removal services in Shreveport, LA for hazardous trees, tree trimming, stump work, and storm cleanup. Compare free quotes from local pros.",
  },
  "/services/plumbing/bossier-city": {
    title: "Plumbers in Bossier City, LA | Red River Home Pros",
    description:
      "Find plumbers in Bossier City, LA for leaks, drain problems, frozen pipes, and water heater installation or repair. Compare free quotes from local pros.",
  },
  "/guides/pest-termite-nwla": {
    title: "Shreveport Termite Control Guide | Red River Home Pros",
    description:
      "Read our Shreveport termite control guide to learn about termite signs, WDI certificates, and barrier plans in Shreveport, LA. Compare free quotes.",
  },
  "/guides/tree-removal-storm-cleanup": {
    title: "Storm Tree Removal Guide: Shreveport, LA",
    description:
      "Learn when storm tree removal is needed in Shreveport, LA, covering hazardous trees, debris, and stumps. Request and compare free quotes from local pros.",
  },
  "/services/construction-remodeling/shreveport": {
    title: "Residential Construction in Shreveport, LA",
    description:
      "Find residential construction help in Shreveport, LA for additions, home remodeling, kitchens, and baths. Request and compare free quotes from local pros.",
  },
  "/services/electrical": {
    title: "Electricians in Northwest Louisiana | Red River Home Pros",
    description:
      "Find electricians in Northwest Louisiana, including Shreveport and Bossier City, for panel upgrades and repairs. Compare free quotes from local pros.",
  },
  "/services/hvac": {
    title: "Air Conditioning & HVAC in Northwest Louisiana",
    description:
      "Find air conditioning and HVAC help in Northwest Louisiana, including Shreveport and Bossier City. Compare services and free quotes from local pros.",
  },
  "/services/pest-control": {
    title: "Termite Control in Northwest Louisiana | Red River Home Pros",
    description:
      "Find termite control in Northwest Louisiana, including Shreveport and Bossier City, plus help with other pests. Compare free quotes from local pros.",
  },
  "/services/pest-control/bossier-city": {
    title: "Termite Control in Bossier City, LA | Red River Home Pros",
    description:
      "Find termite control in Bossier City, LA for inspections, termite treatment, and pests like mosquitoes and ants. Compare free quotes from local pros.",
  },
  "/services/tree-removal/benton": {
    title: "Benton Tree Service, LA | Red River Home Pros",
    description:
      "Looking for a Benton tree service? Find help in Benton, LA with tree removal, trimming, stump work, and storm cleanup. Compare free quotes from local pros.",
  },
  "/services/water-damage-restoration/bossier-city": {
    title: "Water Damage Restoration in Bossier City, LA",
    description:
      "Need water damage restoration in Bossier City, LA? Find pros for water extraction, cleanup, and mold remediation. Compare free quotes from local pros.",
  },
  "/services/tree-removal/bossier-city": {
    title: "Tree Service in Bossier City, LA | Red River Home Pros",
    description:
      "Find a tree service in Bossier City, LA for tree removal, trimming, stump grinding, and cleanup after storms. Compare free quotes from local pros.",
  },
  "/services/water-damage-restoration/shreveport": {
    title: "Storm Damage Restoration in Shreveport, LA",
    description:
      "Need storm damage restoration in Shreveport, LA? Find pros for water extraction, flood cleanup, and mold remediation. Compare free quotes from local pros.",
  },
  "/services/pest-control/stonewall": {
    title: "Termite Control in Stonewall, LA | Red River Home Pros",
    description:
      "Find termite control in Stonewall, LA for termite inspections and treatment, plus help with mosquitoes and ants. Compare free quotes from local pros.",
  },
  "/services/roofing/haughton": {
    title: "Roofing in Haughton, LA | Red River Home Pros",
    description:
      "Find roofing help in Haughton, LA for roof replacement, leaks, and repairs after wind, rain, or hail damage. Compare free quotes from local pros.",
  },
  "/services/construction-remodeling/bossier-city": {
    title: "General Contractor in Bossier City, LA | Red River Home Pros",
    description:
      "Find a general contractor in Bossier City, LA for home remodeling, additions, kitchens, and storm rebuilds. Compare free quotes from local pros.",
  },
  "/services/pest-control/haughton": {
    title: "Termite Control in Haughton, LA | Red River Home Pros",
    description:
      "Find termite control in Haughton, LA for termite treatment and household pests such as mosquitoes, ants, and roaches. Compare free quotes from local pros.",
  },
  "/services/roofing/bossier-city": {
    title: "Roofing Company in Bossier City, LA | Red River Home Pros",
    description:
      "Find a roofing company in Bossier City, LA for shingle repair, roof leaks, storm damage, and roof replacement. Compare free quotes from local pros.",
  },
  "/services/tree-removal/haughton": {
    title: "Tree Service & Removal in Haughton, LA | Red River Home Pros",
    description:
      "Find tree service and removal in Haughton, LA for hazardous trees, trimming, stumps, and storm debris cleanup. Compare free quotes from local pros.",
  },
  "/services/electrical/shreveport": {
    title: "Electricians in Shreveport, LA | Red River Home Pros",
    description:
      "Find electricians in Shreveport, LA for panel upgrades, rewiring, storm damage repairs, and electrical safety. Compare free quotes from local pros.",
  },
  "/services/pest-control/benton": {
    title: "Exterminator in Benton, LA | Red River Home Pros",
    description:
      "Need an exterminator in Benton, LA? Find pest control pros for termites, mosquitoes, ants, and roaches. Compare free quotes from local pros.",
  },
  "/services/roofing": {
    title: "Residential Roofing in Northwest Louisiana",
    description:
      "Find residential roofing help in Northwest Louisiana, including Shreveport and Bossier City, for leaks and repairs. Compare free quotes from local pros.",
  },
  "/services/construction-remodeling/haughton": {
    title: "General Contractor in Haughton, LA | Red River Home Pros",
    description:
      "Find a general contractor in Haughton, LA for home remodeling, additions, kitchens, bathrooms, and structural repairs. Compare free quotes from local pros.",
  },
  "/services/construction-remodeling/stonewall": {
    title: "General Contractor in Stonewall, LA | Red River Home Pros",
    description:
      "Find a general contractor in Stonewall, LA for home remodeling, additions, kitchens, and structural repairs. Compare free quotes from local pros.",
  },
  "/services/electrical/bossier-city": {
    title: "Home Surge Protector Install in Bossier City, LA",
    description:
      "Need home surge protector installation in Bossier City, LA? Find electricians for surge protection and wiring. Compare free quotes from local pros.",
  },
  "/services/fencing-concrete/bossier-city": {
    title: "Fence Installation in Bossier City, LA | Red River Home Pros",
    description:
      "Need fence installation in Bossier City, LA? Find pros for privacy fences, driveways, patios, and concrete. Compare free quotes from local pros.",
  },
  "/services/plumbing": {
    title: "Plumbers in Northwest Louisiana | Red River Home Pros",
    description:
      "Looking for a plumber near you? Find plumbers in Northwest Louisiana, including Shreveport, for leaks and drains. Compare free quotes from local pros.",
  },
  "/services/tree-removal/stonewall": {
    title: "Tree Service & Removal in Stonewall, LA",
    description:
      "Find tree service and removal in Stonewall, LA for hazardous trees, trimming, stumps, and storm debris cleanup. Compare free quotes from local pros.",
  },
  "/services/water-damage-restoration/keithville": {
    title: "Mold Removal in Keithville, LA | Red River Home Pros",
    description:
      "Find mold removal help in Keithville, LA, along with water extraction, drying, and cleanup after leaks or storms. Compare free quotes from local pros.",
  },
  "/guides/fencing-concrete-clay": {
    title: "Clay Fencing & Concrete Guide: Shreveport, LA",
    description:
      "Planning a fence in Shreveport, LA? See how clay soil, drainage, and lot rules affect fences and concrete slabs. Compare free quotes from local pros.",
  },
  "/services/construction-remodeling/keithville": {
    title: "Contractor in Keithville, LA | Red River Home Pros",
    description:
      "Looking for a contractor near you? Find a contractor in Keithville, LA for renovations, additions, and repairs. Compare free quotes from local pros.",
  },
  "/services/fencing-concrete/keithville": {
    title: "Fence Companies in Keithville, LA | Red River Home Pros",
    description:
      "Find fence companies in Keithville, LA for wood and vinyl privacy fences, plus driveways, patios, and slabs. Compare free quotes from local pros.",
  },
  "/services/hvac/benton": {
    title: "Air Conditioning & HVAC in Benton, LA | Red River Home Pros",
    description:
      "Find air conditioning and HVAC help in Benton, LA for cooling repairs, heating problems, and home humidity issues. Compare free quotes from local pros.",
  },
  "/services/hvac/haughton": {
    title: "Air Conditioning Service in Haughton, LA",
    description:
      "Need air conditioning service in Haughton, LA? Find pros for cooling repairs, heating issues, and replacement systems. Compare free quotes from local pros.",
  },
  "/services/pest-control/keithville": {
    title: "Pest Control in Keithville, LA | Red River Home Pros",
    description:
      "Find pest control in Keithville, LA for termites, mosquitoes, ants, and roaches, plus year-round prevention. Compare free quotes from local pros.",
  },
  "/services/plumbing/shreveport": {
    title: "Plumbing Contractor in Shreveport, LA | Red River Home Pros",
    description:
      "Find a plumbing contractor in Shreveport, LA for leaks, slab plumbing, drains, frozen pipes, and water heater work. Compare free quotes from local pros.",
  },
  "/services/tree-removal": {
    title: "Tree Service & Removal in Northwest Louisiana",
    description:
      "Find tree service and removal in Northwest Louisiana, including Shreveport and Bossier City, plus storm cleanup. Compare free quotes from local pros.",
  },
  "/services/water-damage-restoration/stonewall": {
    title: "Mold Removal in Stonewall, LA | Red River Home Pros",
    description:
      "Find mold removal help in Stonewall, LA, along with water extraction, drying, and cleanup after leaks or storms. Compare free quotes from local pros.",
  },
};

const GUIDE_DEFAULTS: Record<string, SeoCopy> = {
  "nwla-remodel-costs": {
    title: "Remodel Costs Guide: Shreveport, LA | Red River Home Pros",
    description:
      "See what kitchens, baths, and additions typically involve in Shreveport, LA and nearby parishes. Compare free quotes from local pros.",
  },
  "hvac-humidity-season": {
    title: "HVAC Humidity Guide: Shreveport, LA | Red River Home Pros",
    description:
      "Learn how long cooling seasons and attic heat affect HVAC in Shreveport, LA, plus freeze-week heating checks. Compare free quotes from local pros.",
  },
  "electrical-older-homes": {
    title: "Electrical Safety Guide: Shreveport, LA",
    description:
      "Review panels, storm damage, and wiring patterns in older Shreveport, LA homes and nearby parish houses. Compare free quotes from local pros.",
  },
  "plumbing-clay-and-freeze": {
    title: "Plumbing Guide: Shreveport, LA | Red River Home Pros",
    description:
      "Learn how clay soil, slab leaks, and freeze prep affect plumbing in Shreveport, LA and nearby cities. Compare free quotes from local pros.",
  },
  "roofing-storm-wind": {
    title: "Roofing Storm Guide: Shreveport, LA | Red River Home Pros",
    description:
      "See how wind, hail, heat, and humidity affect roofs in Shreveport, LA and nearby towns. Compare free quotes from local pros.",
  },
  "water-mold-storm-restoration": {
    title: "Water Damage Guide: Shreveport, LA | Red River Home Pros",
    description:
      "Learn how floods, burst pipes, and humidity create drying and mold jobs in Shreveport, LA. Compare free quotes from local pros.",
  },
};

function withBrand(base: string) {
  const branded = `${base} | ${SEO_BRAND}`;
  return branded.length <= 60 ? branded : base;
}

function clipDescription(description: string) {
  if (description.length <= 155) return description;
  return `${description.slice(0, 152).trimEnd()}...`;
}

export function homepageSeo(): SeoCopy {
  return PAGE_OVERRIDES["/"];
}

export function serviceCitySeo(trade: TradeSlug, city: CitySlug): SeoCopy {
  const path = `/services/${trade}/${city}`;
  const override = PAGE_OVERRIDES[path];
  if (override) return override;
  const cityName = CITIES.find((item) => item.slug === city)?.name ?? city;
  const seo = SERVICE_SEO[trade];
  return {
    title: withBrand(`${seo.phrase} in ${cityName}, LA`),
    description: clipDescription(
      `Find ${seo.phrase.toLowerCase()} in ${cityName}, LA for ${seo.details}. Compare free quotes from local pros.`,
    ),
  };
}

export function serviceHubSeo(trade: TradeSlug): SeoCopy {
  const path = `/services/${trade}`;
  const override = PAGE_OVERRIDES[path];
  if (override) return override;
  const seo = SERVICE_SEO[trade];
  return {
    title: withBrand(`${seo.phrase} in Northwest Louisiana`),
    description: clipDescription(
      `Find ${seo.phrase.toLowerCase()} in Northwest Louisiana, including Shreveport and Bossier City, for ${seo.hubDetails}. Compare free quotes from local pros.`,
    ),
  };
}

export function guideSeo(slug: string): SeoCopy | null {
  const path = `/guides/${slug}`;
  if (PAGE_OVERRIDES[path]) return PAGE_OVERRIDES[path];
  if (GUIDE_DEFAULTS[slug]) return GUIDE_DEFAULTS[slug];
  const guide = GUIDES.find((item) => item.slug === slug);
  if (!guide) return null;
  return {
    title: withBrand(guide.title),
    description: clipDescription(guide.summary),
  };
}

export function pageMetadata(copy: SeoCopy, canonical: string): Metadata {
  return {
    title: { absolute: copy.title },
    description: copy.description,
    alternates: { canonical },
  };
}

export function allIndexedSeoPages() {
  return [
    { path: "/", ...homepageSeo() },
    ...TRADES.map((trade) => ({ path: `/services/${trade.slug}`, ...serviceHubSeo(trade.slug) })),
    ...TRADES.flatMap((trade) =>
      CITIES.map((city) => ({
        path: `/services/${trade.slug}/${city.slug}`,
        ...serviceCitySeo(trade.slug, city.slug),
      })),
    ),
    ...GUIDES.map((guide) => ({ path: `/guides/${guide.slug}`, ...guideSeo(guide.slug)! })),
  ];
}
