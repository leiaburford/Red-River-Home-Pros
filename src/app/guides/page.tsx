import Link from "next/link";
import { QuoteForm } from "@/components/QuoteForm";
import { GUIDES } from "@/lib/catalog";

export const metadata = {
  title: { absolute: "Local Home Service Guides | Red River Home Pros" },
  description:
    "Read cost and seasonal guides for home services in Northwest Louisiana, including Shreveport and Bossier City.",
  alternates: { canonical: "/guides" },
};

export default function GuidesPage() {
  return (
    <div className="site-shell grid items-start gap-8 py-10 lg:grid-cols-[1.2fr_0.8fr]">
      <div>
        <h1 className="font-serif text-4xl">Local cost and seasonal guides</h1>
        <div className="mt-6 grid gap-3">
          {GUIDES.map((guide) => (
            <Link key={guide.slug} href={`/guides/${guide.slug}`} className="card p-5 no-underline">
              <h2 className="font-serif text-2xl">{guide.title}</h2>
              <p className="mt-2 text-[var(--muted)]">{guide.summary}</p>
            </Link>
          ))}
        </div>
      </div>
      <QuoteForm sourcePath="/guides" />
    </div>
  );
}
