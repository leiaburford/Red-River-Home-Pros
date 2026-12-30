import { QuoteForm } from "@/components/QuoteForm";
import { ContractorCheckout } from "@/components/ContractorCheckout";

export const metadata = {
  title: { absolute: "Contractor Exclusive Spots | Red River Home Pros" },
  description:
    "Reserve an exclusive Northwest Louisiana trade slot: single city, parish-wide, or all seven cities.",
  alternates: { canonical: "/contractors" },
};

export default function ContractorsPage() {
  return (
    <div className="site-shell grid gap-8 py-10">
      <section>
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--river)]">
          For licensed trade contractors
        </p>
        <h1 className="mt-2 font-serif text-4xl">Exclusive local lead spots</h1>
        <p className="mt-3 max-w-3xl text-[var(--muted)]">
          One paying contractor holds each exclusive slot. Homeowner requests for that trade and
          territory route to the active slot holder. If Stripe is not configured yet, checkout
          records a reservation request instead of charging a card.
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <div className="card p-5">
            <p className="text-sm uppercase tracking-[0.14em] text-[var(--muted)]">Single city</p>
            <p className="mt-2 font-serif text-4xl">$299/mo</p>
            <p className="mt-2 text-sm">Exclusive for one trade in one of the seven cities.</p>
          </div>
          <div className="card p-5">
            <p className="text-sm uppercase tracking-[0.14em] text-[var(--muted)]">Parish-wide</p>
            <p className="mt-2 font-serif text-4xl">$399/mo</p>
            <p className="mt-2 text-sm">Caddo, Bossier, or DeSoto Parish for one trade.</p>
          </div>
          <div className="card p-5">
            <p className="text-sm uppercase tracking-[0.14em] text-[var(--muted)]">All NWLA</p>
            <p className="mt-2 font-serif text-4xl">$799/mo</p>
            <p className="mt-2 text-sm">All seven cities for one trade.</p>
          </div>
        </div>
      </section>
      <div className="grid items-start gap-8 lg:grid-cols-2">
        <ContractorCheckout />
        <QuoteForm sourcePath="/contractors" />
      </div>
    </div>
  );
}
