"use client";

import { FormEvent, useEffect, useState } from "react";
import { CITIES, LEAD_STATUSES, TRADES } from "@/lib/catalog";

type Lead = {
  id: string;
  created_at: string;
  name: string;
  phone: string;
  email: string;
  city: string;
  trade: string;
  urgency: string;
  status: string;
  details: string;
};

type Slot = {
  id: string;
  contractor_id: string;
  trade: string;
  coverage: string;
  city: string | null;
  parish: string | null;
  monthly_cents: number;
  active: boolean;
  business_name: string;
  email: string;
  webhook_url: string | null;
  notify_email: string | null;
};

export function AdminDashboard({
  signedIn,
  viewerLabel,
  simulated,
}: {
  signedIn: boolean;
  viewerLabel: string;
  simulated: boolean;
}) {
  const [token, setToken] = useState("");
  const [error, setError] = useState("");
  const [trade, setTrade] = useState("");
  const [city, setCity] = useState("");
  const [status, setStatus] = useState("");
  const [leads, setLeads] = useState<Lead[]>([]);
  const [slots, setSlots] = useState<Slot[]>([]);
  const [metrics, setMetrics] = useState({ activeSlots: 0, mrrCents: 0, openLeads: 0 });
  const [ready, setReady] = useState(signedIn);

  async function load() {
    const params = new URLSearchParams({ trade, city, status });
    const response = await fetch(`/api/admin/leads?${params.toString()}`);
    if (response.status === 401) {
      setReady(false);
      return;
    }
    const payload = await response.json();
    setLeads(payload.leads ?? []);
    setSlots(payload.slots ?? []);
    setMetrics(payload.metrics ?? { activeSlots: 0, mrrCents: 0, openLeads: 0 });
    setReady(true);
  }

  useEffect(() => {
    if (!signedIn) return;
    const params = new URLSearchParams({ trade, city, status });
    void fetch(`/api/admin/leads?${params.toString()}`)
      .then(async (response) => {
        if (response.status === 401) {
          setReady(false);
          return;
        }
        const payload = await response.json();
        setLeads(payload.leads ?? []);
        setSlots(payload.slots ?? []);
        setMetrics(payload.metrics ?? { activeSlots: 0, mrrCents: 0, openLeads: 0 });
        setReady(true);
      })
      .catch(() => setError("Could not load admin data."));
  }, [signedIn, trade, city, status]);

  async function login(event: FormEvent) {
    event.preventDefault();
    setError("");
    const response = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ token }),
    });
    if (!response.ok) {
      setError("Admin token was not accepted.");
      return;
    }
    await load();
  }

  async function saveSlot(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget).entries());
    const response = await fetch("/api/admin/slots", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!response.ok) {
      const payload = await response.json().catch(() => ({}));
      setError(payload.error || "Could not save slot.");
      return;
    }
    event.currentTarget.reset();
    await load();
  }

  if (!ready) {
    return (
      <form className="card mx-auto grid max-w-md gap-3 p-5" onSubmit={login}>
        <h1 className="font-serif text-3xl">Admin</h1>
        <p className="text-sm text-[var(--muted)]">
          This dashboard is limited to the signed-in app owner or a configured admin token.
        </p>
        <label>
          Admin token
          <input value={token} onChange={(event) => setToken(event.target.value)} type="password" />
        </label>
        <button className="btn btn-primary" type="submit">
          Unlock
        </button>
        {error ? <p className="text-sm text-[var(--river)]">{error}</p> : null}
      </form>
    );
  }

  return (
    <div className="grid gap-6">
      <div>
        <h1 className="font-serif text-4xl">Admin dashboard</h1>
        <p className="mt-2 text-sm text-[var(--muted)]">
          {viewerLabel ? `Viewer: ${viewerLabel}. ` : ""}
          {simulated ? "Local preview uses a simulated signed-in viewer." : ""}
        </p>
      </div>
      <div className="grid gap-3 md:grid-cols-3">
        <div className="card p-4">
          <p className="text-sm text-[var(--muted)]">Active slots</p>
          <p className="font-serif text-3xl">{metrics.activeSlots}</p>
        </div>
        <div className="card p-4">
          <p className="text-sm text-[var(--muted)]">MRR</p>
          <p className="font-serif text-3xl">${(metrics.mrrCents / 100).toFixed(0)}</p>
        </div>
        <div className="card p-4">
          <p className="text-sm text-[var(--muted)]">Open leads</p>
          <p className="font-serif text-3xl">{metrics.openLeads}</p>
        </div>
      </div>
      <div className="card grid gap-3 p-4 md:grid-cols-4">
        <label>
          Trade
          <select value={trade} onChange={(event) => setTrade(event.target.value)}>
            <option value="">All</option>
            {TRADES.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          City
          <select value={city} onChange={(event) => setCity(event.target.value)}>
            <option value="">All</option>
            {CITIES.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          Status
          <select value={status} onChange={(event) => setStatus(event.target.value)}>
            <option value="">All</option>
            {LEAD_STATUSES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
        <div className="flex items-end">
          <a className="btn btn-secondary" href={`/api/admin/export?trade=${trade}&city=${city}&status=${status}`}>
            Export CSV
          </a>
        </div>
      </div>
      <div className="card overflow-x-auto p-4">
        <h2 className="font-serif text-2xl">Leads</h2>
        <table className="mt-3 w-full text-left text-sm">
          <thead>
            <tr>
              <th className="py-2">When</th>
              <th>Name</th>
              <th>Trade</th>
              <th>City</th>
              <th>Status</th>
              <th>Urgency</th>
            </tr>
          </thead>
          <tbody>
            {leads.map((lead) => (
              <tr key={lead.id} className="border-t border-[var(--line)]">
                <td className="py-2">{new Date(lead.created_at).toLocaleString()}</td>
                <td>
                  {lead.name}
                  <div className="text-[var(--muted)]">{lead.phone}</div>
                </td>
                <td>{lead.trade}</td>
                <td>{lead.city}</td>
                <td>{lead.status}</td>
                <td>{lead.urgency}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <form className="card grid gap-3 p-4 md:grid-cols-2" onSubmit={saveSlot}>
        <h2 className="font-serif text-2xl md:col-span-2">Activate a contractor slot</h2>
        <label>
          Business name
          <input name="businessName" required />
        </label>
        <label>
          Email
          <input name="email" type="email" required />
        </label>
        <label>
          Trade
          <select name="trade" required defaultValue="hvac">
            {TRADES.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          Coverage
          <select name="coverage" defaultValue="city">
            <option value="city">City</option>
            <option value="parish">Parish</option>
            <option value="nwla">All NWLA</option>
          </select>
        </label>
        <label>
          City
          <select name="city" defaultValue="shreveport">
            {CITIES.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          Parish
          <select name="parish" defaultValue="caddo">
            <option value="caddo">Caddo</option>
            <option value="bossier">Bossier</option>
            <option value="desoto">DeSoto</option>
          </select>
        </label>
        <label>
          Notify email
          <input name="notifyEmail" type="email" />
        </label>
        <label>
          Webhook URL
          <input name="webhookUrl" placeholder="https://" />
        </label>
        <button className="btn btn-primary md:col-span-2" type="submit">
          Save slot
        </button>
        {error ? <p className="text-sm text-[var(--river)] md:col-span-2">{error}</p> : null}
      </form>
      <div className="card p-4">
        <h2 className="font-serif text-2xl">Slot occupancy</h2>
        {slots.length === 0 ? (
          <p className="mt-3 text-sm text-[var(--muted)]">No contractor slots are active yet.</p>
        ) : null}
        <ul className="mt-3 grid gap-2 text-sm">
          {slots.map((slot) => (
            <li key={slot.id} className="border-t border-[var(--line)] py-2">
              {slot.business_name} · {slot.trade} · {slot.coverage}
              {slot.city ? ` · ${slot.city}` : ""}
              {slot.parish ? ` · ${slot.parish}` : ""} · {slot.active ? "active" : "inactive"} · $
              {(slot.monthly_cents / 100).toFixed(0)}
              {slot.webhook_url ? ` · webhook set` : ""}
              {slot.notify_email ? ` · ${slot.notify_email}` : ""}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
