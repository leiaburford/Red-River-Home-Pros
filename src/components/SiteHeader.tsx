import Image from "next/image";
import Link from "next/link";
import { getSiteName } from "@/lib/site";
import { TRADES } from "@/lib/catalog";

export function SiteHeader() {
  const siteName = getSiteName();
  return (
    <header className="border-b border-[var(--line)] bg-[rgba(255,250,243,0.9)] backdrop-blur">
      <div className="site-shell flex flex-wrap items-center justify-between gap-4 py-4">
        <Link href="/" className="flex items-center gap-3 no-underline">
          <Image
            src="/icon-192.png"
            alt=""
            width={40}
            height={40}
            className="h-10 w-10 rounded-xl"
          />
          <span>
            <span className="block font-serif text-xl leading-none">{siteName}</span>
            <span className="text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
              Northwest Louisiana matching
            </span>
          </span>
        </Link>
        <nav className="flex flex-wrap gap-4 text-sm font-semibold">
          <Link href="/services">Services</Link>
          <Link href="/guides">Guides</Link>
          <Link href="/about">About</Link>
          <Link href="/contractors">Contractors</Link>
          <a className="btn btn-primary !py-2 !px-4" href="#quote">
            Get quotes
          </a>
        </nav>
      </div>
      <div className="site-shell hidden flex-wrap gap-3 pb-3 text-xs text-[var(--muted)] md:flex">
        {TRADES.map((trade) => (
          <Link key={trade.slug} href={`/services/${trade.slug}`}>
            {trade.short}
          </Link>
        ))}
      </div>
    </header>
  );
}
