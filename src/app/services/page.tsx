import Link from "next/link";
import { QuoteForm } from "@/components/QuoteForm";
import { CITIES, TRADES } from "@/lib/catalog";

export const metadata = {
  title: { absolute: "Home Services in Northwest Louisiana | Red River Home Pros" },
  description:
    "Browse trade hubs and local pages for home services in Northwest Louisiana, including Shreveport and Bossier City.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <div className="site-shell grid items-start gap-8 py-10 lg:grid-cols-[1.2fr_0.8fr]">
      <div>
        <h1 className="font-serif text-4xl">Services by trade and city</h1>
        <p className="mt-3 text-[var(--muted)]">
          Each trade has a hub page and a unique local page for every covered city.
        </p>
        <div className="mt-6 grid gap-4">
          {TRADES.map((trade) => (
            <section key={trade.slug} className="card p-5">
              <Link href={`/services/${trade.slug}`} className="font-serif text-2xl no-underline">
                {trade.name}
              </Link>
              <p className="mt-1 text-sm text-[var(--muted)]">{trade.summary}</p>
              <div className="mt-3 flex flex-wrap gap-2 text-sm">
                {CITIES.map((city) => (
                  <Link key={city.slug} href={`/services/${trade.slug}/${city.slug}`}>
                    {city.name}
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
      <QuoteForm sourcePath="/services" />
    </div>
  );
}
