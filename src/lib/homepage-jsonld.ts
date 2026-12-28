import { CITIES, TRADES } from "@/lib/catalog";
import { absoluteUrl, ORGANIZATION_SAME_AS } from "@/lib/site";

export const HOMEPAGE_DESCRIPTION =
  "Independent matching and quote network for construction, HVAC, electrical, plumbing, roofing, restoration, tree work, pest control, and fencing or concrete in Shreveport, Bossier City, Benton, Haughton, Greenwood, Keithville, and Stonewall across Caddo, Bossier, and DeSoto parishes, LA.";

export const BRAND_LOGO_PATH = "/icon-512.png";

function areaServed() {
  return CITIES.map((city) => ({
    "@type": "City" as const,
    name: city.name,
    containedInPlace: {
      "@type": "AdministrativeArea" as const,
      name: `${city.parish} Parish, Louisiana`,
    },
  }));
}

type AreaServed = ReturnType<typeof areaServed>;

export function organizationId(siteUrl: string) {
  return `${siteUrl.replace(/\/$/, "")}/#organization`;
}

export function websiteId(siteUrl: string) {
  return `${siteUrl.replace(/\/$/, "")}/#website`;
}

type OrganizationRef = {
  "@type": "Organization";
  "@id": string;
  name: string;
  url: string;
};

export type HomepageJsonLd = [
  {
    "@context": "https://schema.org";
    "@type": "WebSite";
    "@id": string;
    name: string;
    url: string;
    description: string;
    areaServed: AreaServed;
    publisher: OrganizationRef;
  },
  {
    "@context": "https://schema.org";
    "@type": "Organization";
    "@id": string;
    name: string;
    url: string;
    logo: string;
    sameAs: readonly string[];
    description: string;
    areaServed: AreaServed;
    hasOfferCatalog: {
      "@type": "OfferCatalog";
      name: string;
      itemListElement: Array<{
        "@type": "Offer";
        itemOffered: {
          "@type": "Service";
          name: string;
          description: string;
          url: string;
          provider: OrganizationRef;
          areaServed: AreaServed;
        };
      }>;
    };
  },
  {
    "@context": "https://schema.org";
    "@type": "ItemList";
    name: string;
    numberOfItems: number;
    itemListElement: Array<{
      "@type": "ListItem";
      position: number;
      name: string;
      url: string;
    }>;
  },
];

export function homepageJsonLd(siteName: string, siteUrl: string): HomepageJsonLd {
  const served = areaServed();
  const orgId = organizationId(siteUrl);
  const organization: OrganizationRef = {
    "@type": "Organization",
    "@id": orgId,
    name: siteName,
    url: siteUrl,
  };

  return [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": websiteId(siteUrl),
      name: siteName,
      url: siteUrl,
      description: HOMEPAGE_DESCRIPTION,
      areaServed: served,
      publisher: organization,
    },
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": orgId,
      name: siteName,
      url: siteUrl,
      logo: absoluteUrl(siteUrl, BRAND_LOGO_PATH),
      sameAs: ORGANIZATION_SAME_AS,
      description: HOMEPAGE_DESCRIPTION,
      areaServed: served,
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Northwest Louisiana home services",
        itemListElement: TRADES.map((trade) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: trade.name,
            description: trade.summary,
            url: absoluteUrl(siteUrl, `/services/${trade.slug}`),
            provider: organization,
            areaServed: served,
          },
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Home service trades",
      numberOfItems: TRADES.length,
      itemListElement: TRADES.map((trade, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: trade.name,
        url: absoluteUrl(siteUrl, `/services/${trade.slug}`),
      })),
    },
  ];
}
