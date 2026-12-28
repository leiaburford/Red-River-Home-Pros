import { JsonLd } from "@/components/JsonLd";
import { QuoteForm } from "@/components/QuoteForm";
import { CITIES } from "@/lib/catalog";
import { organizationId } from "@/lib/homepage-jsonld";
import { absoluteUrl, getSiteName, getSiteUrl } from "@/lib/site";

export async function generateMetadata() {
  const siteName = getSiteName();
  const siteUrl = await getSiteUrl();
  return {
    title: "About",
    description: `${siteName} is an independent home-services matching network for Shreveport, Bossier City, Benton, Haughton, Greenwood, Keithville, and Stonewall in Caddo, Bossier, and DeSoto parishes, Louisiana.`,
    alternates: { canonical: absoluteUrl(siteUrl, "/about") },
  };
}

export default async function AboutPage() {
  const siteName = getSiteName();
  const siteUrl = await getSiteUrl();

  return (
    <div className="site-shell grid items-start gap-8 py-10 lg:grid-cols-[1.2fr_0.8fr]">
      <article className="grid gap-4">
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "AboutPage",
            name: `About ${siteName}`,
            url: absoluteUrl(siteUrl, "/about"),
            mainEntity: { "@id": organizationId(siteUrl) },
          }}
        />
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--river)]">
          Independent matching network
        </p>
        <h1 className="font-serif text-4xl">About {siteName}</h1>
        <p>
          {siteName} is an independent home-services matching network for Shreveport, Bossier City,
          Benton, Haughton, Greenwood, Keithville, and Stonewall. Those cities sit in Caddo, Bossier,
          and DeSoto parishes in Louisiana. Homeowners use the site to request quotes for
          construction and remodeling, HVAC, electrical, plumbing, roofing, water and mold
          restoration, tree work, pest control, and fencing or concrete.
        </p>
        <p>
          The network routes a request to an exclusive local contractor for that trade and territory
          when a slot is active. {siteName} is not a contractor, remodeler, or real-estate brokerage,
          and submitting a request does not hire a crew or guarantee that a slot is filled.
        </p>
        <p>
          {siteName} is not affiliated with similarly named companies, including Red River
          Remodelers. This site is a Northwest Louisiana matching and quote network only.
        </p>
        <h2 className="mt-2 font-serif text-2xl">Where the network works</h2>
        <ul className="grid gap-1">
          {CITIES.map((city) => (
            <li key={city.slug}>
              {city.name}, {city.parish} Parish
            </li>
          ))}
        </ul>
      </article>
      <QuoteForm sourcePath="/about" />
    </div>
  );
}
