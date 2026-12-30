import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { QuoteForm } from "@/components/QuoteForm";
import { getTradeHub } from "@/content/hubs";
import { TRADES } from "@/lib/catalog";
import { pageMetadata, serviceHubSeo } from "@/lib/seo-metadata";
import { absoluteUrl, getSiteName, getSiteUrl } from "@/lib/site";
import type { TradeSlug } from "@/lib/catalog";

export function generateStaticParams() {
  return TRADES.map((trade) => ({ trade: trade.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ trade: string }> }) {
  const { trade } = await params;
  const hub = getTradeHub(trade);
  if (!hub) return {};
  const siteUrl = await getSiteUrl();
  return pageMetadata(serviceHubSeo(trade as TradeSlug), absoluteUrl(siteUrl, `/services/${trade}`));
}

export default async function TradeHubPage({ params }: { params: Promise<{ trade: string }> }) {
  const { trade } = await params;
  const hub = getTradeHub(trade);
  if (!hub) notFound();
  const siteName = getSiteName();
  const siteUrl = await getSiteUrl();

  return (
    <div className="site-shell grid items-start gap-8 py-10 lg:grid-cols-[1.2fr_0.8fr]">
      <article>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Service",
            name: hub.title,
            provider: { "@type": "Organization", name: siteName, url: siteUrl },
            areaServed: hub.cities.map((city) => city.name),
            description: hub.description,
          }}
        />
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--river)]">Trade hub</p>
        <h1 className="mt-2 font-serif text-4xl">{hub.title}</h1>
        <p className="mt-4 text-lg text-[var(--muted)]">{hub.intro}</p>
        <ul className="mt-4 grid gap-2">
          {hub.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
        <h2 className="mt-8 font-serif text-2xl">Local pages</h2>
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          {hub.cities.map((city) => (
            <Link
              key={city.slug}
              href={`/services/${hub.trade.slug}/${city.slug}`}
              className="card p-4 no-underline"
            >
              <p className="font-semibold">
                {hub.trade.short} in {city.name}
              </p>
              <p className="text-sm text-[var(--muted)]">
                {city.parish} Parish · {city.zips.join(", ")}
              </p>
            </Link>
          ))}
        </div>
      </article>
      <QuoteForm defaultTrade={hub.trade.slug} sourcePath={`/services/${hub.trade.slug}`} />
    </div>
  );
}
