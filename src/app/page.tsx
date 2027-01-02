import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { QuoteForm } from "@/components/QuoteForm";
import { HOME_CITY_ANCHORS } from "@/content/ranking-push";
import { CITIES, GUIDES, TRADES } from "@/lib/catalog";
import { homepageJsonLd } from "@/lib/homepage-jsonld";
import { homepageSeo, pageMetadata } from "@/lib/seo-metadata";
import { absoluteUrl, getSiteName, getSiteUrl } from "@/lib/site";

export async function generateMetadata() {
  const siteUrl = await getSiteUrl();
  return pageMetadata(homepageSeo(), absoluteUrl(siteUrl, "/"));
}

export default async function HomePage() {
  const siteName = getSiteName();
  const siteUrl = await getSiteUrl();
  return (
    <div className="site-shell grid gap-10 py-10">
      <JsonLd data={homepageJsonLd(siteName, siteUrl)} />
      <section className="grid items-start gap-8 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--river)]">
            Caddo · Bossier · DeSoto
          </p>
          <h1 className="mt-3 font-serif text-4xl leading-tight md:text-5xl">
            Local home-service quotes for the Red River valley
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-[var(--muted)]">
            {siteName} is an independent matching network for construction, HVAC, electrical,
            plumbing, roofing, restoration, tree work, pest control, and fencing or concrete in
            Shreveport, Bossier City, Benton, Haughton, Greenwood, Keithville, and Stonewall.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a className="btn btn-primary" href="#quote">
              Request a quote
            </a>
            <Link className="btn btn-secondary" href="/services">
              Browse local pages
            </Link>
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {TRADES.map((trade) => (
              <Link key={trade.slug} href={`/services/${trade.slug}`} className="card p-4 no-underline">
                <p className="font-serif text-xl">{trade.name}</p>
                <p className="mt-1 text-sm text-[var(--muted)]">{trade.summary}</p>
              </Link>
            ))}
          </div>
        </div>
        <QuoteForm sourcePath="/" />
      </section>

      <section>
        <h2 className="font-serif text-3xl">Seven cities, three parishes</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {CITIES.map((city) => (
            <div key={city.slug} className="card p-4">
              <p className="font-semibold">
                {city.name}
                <span className="ml-2 text-sm font-normal text-[var(--muted)]">{city.parish} Parish</span>
              </p>
              <p className="mt-1 text-sm text-[var(--muted)]">ZIPs {city.zips.join(", ")}</p>
              <div className="mt-3 flex flex-wrap gap-2 text-sm">
                {TRADES.map((trade) => (
                  <Link key={trade.slug} href={`/services/${trade.slug}/${city.slug}`}>
                    {HOME_CITY_ANCHORS[`${trade.slug}/${city.slug}`] ?? trade.short}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="font-serif text-3xl">Local cost and seasonal guides</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {GUIDES.map((guide) => (
            <Link key={guide.slug} href={`/guides/${guide.slug}`} className="card p-4 no-underline">
              <p className="font-serif text-xl">{guide.title}</p>
              <p className="mt-1 text-sm text-[var(--muted)]">{guide.summary}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
