import { QuoteForm } from "@/components/QuoteForm";
import { getSiteName } from "@/lib/site";

export const metadata = {
  title: { absolute: "Privacy | Red River Home Pros" },
  description:
    "Learn how Red River Home Pros collects and uses quote-request details for Northwest Louisiana home-service matching.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  const siteName = getSiteName();
  return (
    <div className="site-shell grid items-start gap-8 py-10 lg:grid-cols-[1.2fr_0.8fr]">
      <article className="grid gap-4">
        <h1 className="font-serif text-4xl">Privacy</h1>
        <p>
          {siteName} collects quote-request details so a matching coordinator or the exclusive
          contractor for that trade and territory can respond. That includes name, phone, email, ZIP,
          city, trade, project notes, and urgency.
        </p>
        <p>
          We store requests to operate the matching network, prevent abuse, and route work. We do not
          sell request lists as a public directory. Payment details for contractor subscriptions are
          handled by Stripe when checkout is enabled.
        </p>
        <p>
          Contact consent is collected on the quote form. You can ask to close a request by replying
          to the follow-up message you receive.
        </p>
      </article>
      <QuoteForm sourcePath="/privacy" />
    </div>
  );
}
