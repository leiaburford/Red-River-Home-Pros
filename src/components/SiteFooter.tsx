import Link from "next/link";
import { CITIES, TRADES } from "@/lib/catalog";
import { getSiteName } from "@/lib/site";

export function SiteFooter() {
  const siteName = getSiteName();
  return (
    <footer className="mt-16 border-t border-[var(--line)] bg-[var(--pine)] text-[#f6f0e6]">
      <div className="site-shell grid gap-8 py-10 md:grid-cols-3">
        <div>
          <p className="font-serif text-2xl">{siteName}</p>
          <p className="mt-2 text-sm text-[#e4d8c4]">
            Independent home-services matching and quote network for Caddo, Bossier, and DeSoto
            parishes. We connect homeowners with exclusive local contractors.
          </p>
        </div>
        <div>
          <p className="font-semibold">Trades</p>
          <ul className="mt-2 grid gap-1 text-sm">
            {TRADES.map((trade) => (
              <li key={trade.slug}>
                <Link href={`/services/${trade.slug}`}>{trade.name}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-semibold">Cities</p>
          <ul className="mt-2 grid gap-1 text-sm">
            {CITIES.map((city) => (
              <li key={city.slug}>
                {city.name}, {city.parish} Parish
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm">
            <Link href="/about">About</Link>
            {" · "}
            <Link href="/privacy">Privacy</Link>
            {" · "}
            <Link href="/terms">Terms</Link>
            {" · "}
            <Link href="/admin">Admin</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
