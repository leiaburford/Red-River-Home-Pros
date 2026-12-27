"use client";

import { FormEvent, useState } from "react";
import { CITIES, PARISHES, TRADES } from "@/lib/catalog";

export function ContractorCheckout() {
  const [coverage, setCoverage] = useState<"city" | "parish" | "nwla">("city");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    const data = Object.fromEntries(new FormData(event.currentTarget).entries());
    const response = await fetch("/api/contractors/checkout", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(data),
    });
    const payload = (await response.json().catch(() => ({}))) as {
      error?: string;
      url?: string;
      mode?: string;
    };
    setBusy(false);
    if (!response.ok) {
      setMessage(payload.error || "Could not start checkout.");
      return;
    }
    if (payload.url) {
      window.location.href = payload.url;
      return;
    }
    setMessage(
      payload.mode === "preview"
        ? "Reservation request saved. Card checkout will open after Stripe keys are added."
        : "Request received.",
    );
  }

  return (
    <form className="card grid gap-3 p-5" onSubmit={onSubmit}>
      <h2 className="font-serif text-2xl">Reserve a slot</h2>
      <label>
        Business name
        <input name="businessName" required />
      </label>
      <label>
        Contact name
        <input name="contactName" required />
      </label>
      <label>
        Email
        <input name="email" type="email" required />
      </label>
      <label>
        Phone
        <input name="phone" required />
      </label>
      <label>
        Trade
        <select name="trade" required defaultValue="">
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
      <label>
        Coverage
        <select
          name="coverage"
          value={coverage}
          onChange={(event) => setCoverage(event.target.value as typeof coverage)}
        >
          <option value="city">Single city — $299/mo</option>
          <option value="parish">Parish-wide — $399/mo</option>
          <option value="nwla">All NWLA — $799/mo</option>
        </select>
      </label>
      {coverage === "city" ? (
        <label>
          City
          <select name="city" required defaultValue="">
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
      ) : null}
      {coverage === "parish" ? (
        <label>
          Parish
          <select name="parish" required defaultValue="">
            <option value="" disabled>
              Select a parish
            </option>
            {PARISHES.map((parish) => (
              <option key={parish.slug} value={parish.slug}>
                {parish.name} Parish
              </option>
            ))}
          </select>
        </label>
      ) : null}
      <div className="hidden" aria-hidden="true">
        <input name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <button className="btn btn-primary" disabled={busy} type="submit">
        {busy ? "Starting..." : "Continue to checkout"}
      </button>
      {message ? <p className="text-sm text-[var(--pine)]">{message}</p> : null}
    </form>
  );
}
