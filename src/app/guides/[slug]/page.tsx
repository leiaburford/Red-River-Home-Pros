import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { QuoteForm } from "@/components/QuoteForm";
import { RelatedRankingLinks } from "@/components/RelatedRankingLinks";
import { getGuideContent } from "@/content/guides";
import { GUIDES } from "@/lib/catalog";
import { guideSeo, pageMetadata } from "@/lib/seo-metadata";
import { absoluteUrl, getSiteName, getSiteUrl } from "@/lib/site";

export function generateStaticParams() {
  return GUIDES.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = getGuideContent(slug);
  const seo = guideSeo(slug);
  if (!guide || !seo) return {};
  const siteUrl = await getSiteUrl();
  return pageMetadata(seo, absoluteUrl(siteUrl, `/guides/${slug}`));
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = getGuideContent(slug);
  if (!guide) notFound();
  const siteName = getSiteName();
  const siteUrl = await getSiteUrl();

  return (
    <div className="site-shell grid items-start gap-8 py-10 lg:grid-cols-[1.2fr_0.8fr]">
      <article>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            name: guide.title,
            publisher: { "@type": "Organization", name: siteName, url: siteUrl },
            mainEntity: guide.faqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: { "@type": "Answer", text: faq.answer },
            })),
          }}
        />
        <h1 className="font-serif text-4xl">{guide.title}</h1>
        <p className="mt-4 text-lg text-[var(--muted)]">{guide.intro}</p>
        <div className="mt-6 grid gap-5">
          {guide.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-serif text-2xl">{section.heading}</h2>
              <p className="mt-2">{section.body}</p>
            </section>
          ))}
        </div>
        <RelatedRankingLinks path={`/guides/${slug}`} />
        <h2 className="mt-8 font-serif text-2xl">Guide questions</h2>
        <div className="mt-3 grid gap-3">
          {guide.faqs.map((faq) => (
            <section key={faq.question} className="card p-4">
              <h3 className="font-semibold">{faq.question}</h3>
              <p className="mt-1 text-[var(--muted)]">{faq.answer}</p>
            </section>
          ))}
        </div>
      </article>
      <QuoteForm defaultTrade={guide.trade} sourcePath={`/guides/${slug}`} />
    </div>
  );
}
