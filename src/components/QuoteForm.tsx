"use client";

import { FormEvent, useMemo, useState } from "react";
import { CITIES, TRADES, URGENCIES } from "@/lib/catalog";

type Props = {
  defaultTrade?: string;
  defaultCity?: string;
  sourcePath?: string;
};

export function QuoteForm({ defaultTrade, defaultCity, sourcePath }: Props) {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const cityZips = useMemo(() => {
    const city = CITIES.find((item) => item.slug === defaultCity);
    return city?.zips[0] ?? "";
  }, [defaultCity]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setMessage("");
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    const response = await fetch("/api/leads", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        ...data,
        tcpaConsent: data.tcpaConsent === "on",
        sourcePath,
      }),
    });
    const payload = (await response.json().catch(() => ({}))) as { error?: string };
    if (!response.ok) {
      setStatus("error");
      setMessage(payload.error || "Could not submit the request. Check the form and try again.");
      return;
    }
    setStatus("success");
    setMessage("Request received. A local matching coordinator will follow up using the details you provided.");
    form.reset();
    form.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <form className="card grid gap-3 p-5" onSubmit={onSubmit} id="quote">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--river)]">Request a quote</p>
        <h2 className="mt-1 font-serif text-2xl">Tell us about the project</h2>
        <p className="mt-1 text-sm text-[var(--muted)]">
          Independent matching for Northwest Louisiana homeowners. No obligation to hire.
        </p>
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        <label>
          Name
          <input name="name" required minLength={2} autoComplete="name" />
        </label>
        <label>
          Phone
          <input name="phone" required autoComplete="tel" />
        </label>
        <label>
          Email
          <input name="email" type="email" required autoComplete="email" />
        </label>
        <label>
          ZIP
          <input name="zip" required pattern="\d{5}" defaultValue={cityZips} inputMode="numeric" />
        </label>
        <label>
          City
          <select name="city" required defaultValue={defaultCity ?? ""}>
            <option value="" disabled>
              Select a city
            </option>
            {CITIES.map((city) => (
              <option key={city.slug} value={city.slug}>
                {city.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          Trade
          <select name="trade" required defaultValue={defaultTrade ?? ""}>
            <option value="" disabled>
              Select a trade
            </option>
            {TRADES.map((trade) => (
              <option key={trade.slug} value={trade.slug}>
                {trade.name}
              </option>
            ))}
          </select>
        </label>
      </div>
      <label>
        Urgency
        <select name="urgency" required defaultValue="Planning">
          {URGENCIES.map((urgency) => (
            <option key={urgency} value={urgency}>
              {urgency}
            </option>
          ))}
        </select>
      </label>
      <label>
        Project details
        <textarea name="details" required minLength={10} rows={4} />
      </label>
      <div className="hidden" aria-hidden="true">
        <label>
          Company
          <input name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <label className="consent text-sm">
        <input type="checkbox" name="tcpaConsent" required />
        <span>
          I agree to be contacted by phone, text, or email about this request, including by automated
          means. Consent is not a condition of purchase. Message and data rates may apply.
        </span>
      </label>
      <button className="btn btn-primary" type="submit" disabled={status === "submitting"}>
        {status === "submitting" ? "Sending..." : "Submit request"}
      </button>
      {message ? (
        <p className={status === "error" ? "text-sm text-[var(--river)]" : "text-sm text-[var(--pine)]"}>{message}</p>
      ) : null}
    </form>
  );
}
