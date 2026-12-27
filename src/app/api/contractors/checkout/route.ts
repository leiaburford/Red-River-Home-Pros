import { contractorCheckoutSchema } from "@/lib/validation";
import { clientIp, enforceRateLimit, hashIp } from "@/lib/rate-limit";
import { coverageLabel, coveragePrice, getStripe } from "@/lib/stripe";
import { slotIsTaken } from "@/lib/routing";
import { sql } from "@/lib/db";
import { getSiteUrl } from "@/lib/site";

export async function POST(request: Request) {
  const limit = await enforceRateLimit(`checkout:${hashIp(clientIp(request))}`, 6);
  if (!limit.allowed) {
    return Response.json({ error: "Too many checkout attempts. Try again later." }, { status: 429 });
  }

  const body = await request.json().catch(() => null);
  if (body && typeof body === "object" && String((body as { website?: string }).website || "").trim()) {
    return Response.json({ ok: true, mode: "preview" });
  }

  const parsed = contractorCheckoutSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json({ error: "Please complete the contractor form." }, { status: 400 });
  }
  const data = parsed.data;
  if (data.coverage === "city" && !data.city) {
    return Response.json({ error: "Choose a city for a single-city slot." }, { status: 400 });
  }
  if (data.coverage === "parish" && !data.parish) {
    return Response.json({ error: "Choose a parish for a parish-wide slot." }, { status: 400 });
  }

  const taken = await slotIsTaken({
    trade: data.trade,
    coverage: data.coverage,
    city: data.city,
    parish: data.parish,
  });
  if (taken) {
    return Response.json({ error: "That exclusive slot is already occupied." }, { status: 409 });
  }

  const amount = coveragePrice(data.coverage);
  const stripe = getStripe();
  const siteUrl = await getSiteUrl();

  if (!stripe) {
    await sql(
      `insert into contractor_requests (business_name, contact_name, email, phone, trade, coverage, city, parish, monthly_cents, notes)
       values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)`,
      [
        data.businessName,
        data.contactName,
        data.email,
        data.phone,
        data.trade,
        data.coverage,
        data.city ?? null,
        data.parish ?? null,
        amount,
        "preview_request_stripe_unset",
      ],
    );
    console.log("stripe checkout skipped: STRIPE_SECRET_KEY unset");
    return Response.json({ ok: true, mode: "preview" });
  }

  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    customer_email: data.email,
    success_url: `${siteUrl}/thank-you?checkout=success`,
    cancel_url: `${siteUrl}/contractors?checkout=cancel`,
    line_items: [
      {
        quantity: 1,
        price_data: {
          currency: "usd",
          unit_amount: amount,
          recurring: { interval: "month" },
          product_data: {
            name: `${coverageLabel(data.coverage, data.city, data.parish)} · ${data.trade}`,
          },
        },
      },
    ],
    metadata: {
      businessName: data.businessName,
      contactName: data.contactName,
      email: data.email,
      phone: data.phone,
      trade: data.trade,
      coverage: data.coverage,
      city: data.city ?? "",
      parish: data.parish ?? "",
      monthlyCents: String(amount),
    },
    subscription_data: {
      metadata: {
        trade: data.trade,
        coverage: data.coverage,
        city: data.city ?? "",
        parish: data.parish ?? "",
      },
    },
  });

  return Response.json({ ok: true, mode: "stripe", url: session.url });
}
