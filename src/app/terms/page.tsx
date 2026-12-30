import { QuoteForm } from "@/components/QuoteForm";
import { getSiteName } from "@/lib/site";

export const metadata = {
  title: { absolute: "Terms | Red River Home Pros" },
  description:
    "Read the terms for using the Red River Home Pros matching and quote network in Northwest Louisiana.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  const siteName = getSiteName();
  return (
    <div className="site-shell grid items-start gap-8 py-10 lg:grid-cols-[1.2fr_0.8fr]">
      <article className="grid gap-4">
        <h1 className="font-serif text-4xl">Terms</h1>
        <p>
          {siteName} is a matching and quote network. Submitting a request does not hire a contractor
          or guarantee that a slot is filled. Contractors are independent businesses responsible for
          licensing, insurance, and the work they perform.
        </p>
        <p>
          Exclusive contractor spots are monthly subscriptions. A slot stays active while the
          subscription is in good standing. If a subscription is canceled, unpaid, or past due, the
          slot can be deactivated and later offered to another contractor.
        </p>
        <p>
          Use the site only for genuine home-service requests. Automated or abusive submissions may
          be rate-limited or discarded.
        </p>
      </article>
      <QuoteForm sourcePath="/terms" />
    </div>
  );
}
