import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { QuoteForm } from "@/components/QuoteForm";
import { allLocalPages, getLocalPage } from "@/content/local";
import { pageMetadata, serviceCitySeo } from "@/lib/seo-metadata";
import { absoluteUrl, getSiteName, getSiteUrl } from "@/lib/site";
import type { CitySlug, TradeSlug } from "@/lib/catalog";

export function generateStaticParams() {
  return allLocalPages().map((page) => ({ trade: page.trade.slug, city: page.city.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ trade: string; city: string }>;
}) {
  const { trade, city } = await params;
  const page = getLocalPage(trade, city);
  if (!page) return {};
  const siteUrl = await getSiteUrl();
  return pageMetadata(
    serviceCitySeo(trade as TradeSlug, city as CitySlug),
    absoluteUrl(siteUrl, `/services/${trade}/${city}`),
  );
}

export default async function LocalServicePage({
  params,
}: {
  params: Promise<{ trade: string; city: string }>;
}) {
  const { trade, city } = await params;
  const page = getLocalPage(trade, city);
  if (!page) notFound();
  const siteName = getSiteName();
  const siteUrl = await getSiteUrl();
  const path = `/services/${trade}/${city}`;

  return (
    <div className="site-shell grid items-start gap-8 py-10 lg:grid-cols-[1.2fr_0.8fr]">
      <article>
        <JsonLd
          data={[
            {
              "@context": "https://schema.org",
              "@type": "Service",
              name: page.title,
              serviceType: page.trade.name,
              provider: { "@type": "Organization", name: siteName, url: siteUrl },
              areaServed: {
                "@type": "City",
                name: page.city.name,
                containedInPlace: { "@type": "AdministrativeArea", name: `${page.city.parish} Parish, Louisiana` },
              },
              description: page.description,
              url: absoluteUrl(siteUrl, path),
            },
            {
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: page.faqs.map((faq) => ({
                "@type": "Question",
                name: faq.question,
                acceptedAnswer: { "@type": "Answer", text: faq.answer },
              })),
            },
          ]}
        />
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--river)]">
          {page.city.parish} Parish · {page.city.zips.join(", ")}
        </p>
        <h1 className="mt-2 font-serif text-4xl">{page.title}</h1>
        <p className="mt-4 text-lg text-[var(--muted)]">{page.intro}</p>
        <div className="mt-6 grid gap-4">
          {page.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <h2 className="mt-8 font-serif text-2xl">Local questions</h2>
        <div className="mt-3 grid gap-3">
          {page.faqs.map((faq) => (
            <section key={faq.question} className="card p-4">
              <h3 className="font-semibold">{faq.question}</h3>
              <p className="mt-1 text-[var(--muted)]">{faq.answer}</p>
            </section>
          ))}
        </div>
      </article>
      <QuoteForm defaultTrade={page.trade.slug} defaultCity={page.city.slug} sourcePath={path} />
    </div>
  );
}
