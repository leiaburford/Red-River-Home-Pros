import Link from "next/link";
import { QuoteForm } from "@/components/QuoteForm";

export const metadata = {
  title: { absolute: "Thank You | Red River Home Pros" },
  description: "Your Northwest Louisiana home-service quote request was received.",
  alternates: { canonical: "/thank-you" },
};

export default function ThankYouPage() {
  return (
    <div className="site-shell grid items-start gap-8 py-10 lg:grid-cols-[1.2fr_0.8fr]">
      <div>
        <h1 className="font-serif text-4xl">Thank you</h1>
        <p className="mt-3 text-[var(--muted)]">
          If you just submitted a homeowner request, it is in the matching queue. If you reserved a
          contractor slot, checkout or the preview reservation is recorded.
        </p>
        <Link className="btn btn-primary mt-6" href="/">
          Back home
        </Link>
      </div>
      <QuoteForm sourcePath="/thank-you" />
    </div>
  );
}
