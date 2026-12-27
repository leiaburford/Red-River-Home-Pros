import { getStripe } from "@/lib/stripe";
import { sql } from "@/lib/db";
import type Stripe from "stripe";

export async function POST(request: Request) {
  const stripe = getStripe();
  const secret = process.env.STRIPE_WEBHOOK_SECRET?.trim() ?? "";
  if (!stripe || !secret) {
    console.log("stripe webhook skipped: Stripe env vars unset");
    return Response.json({ ok: true, skipped: true });
  }

  const signature = request.headers.get("stripe-signature");
  if (!signature) {
    return Response.json({ error: "missing signature" }, { status: 400 });
  }

  const raw = await request.text();
  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(raw, signature, secret);
  } catch {
    return Response.json({ error: "invalid signature" }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const meta = session.metadata ?? {};
    const subscriptionId =
      typeof session.subscription === "string" ? session.subscription : session.subscription?.id;
    const customerId = typeof session.customer === "string" ? session.customer : session.customer?.id;
    if (meta.trade && meta.coverage && meta.email && meta.businessName) {
      const contractors = await sql<{ id: string }>(
        `insert into contractors (business_name, contact_name, email, phone, notify_email, stripe_customer_id, stripe_subscription_id, active)
         values ($1,$2,$3,$4,$3,$5,$6,true)
         returning id`,
        [
          meta.businessName,
          meta.contactName || meta.businessName,
          meta.email,
          meta.phone || null,
          customerId ?? null,
          subscriptionId ?? null,
        ],
      );
      const contractorId = contractors[0]?.id;
      if (contractorId) {
        await sql(
          `insert into contractor_slots (contractor_id, trade, coverage, city, parish, monthly_cents, active, stripe_subscription_id)
           values ($1,$2,$3,$4,$5,$6,true,$7)`,
          [
            contractorId,
            meta.trade,
            meta.coverage,
            meta.city || null,
            meta.parish || null,
            Number(meta.monthlyCents || 0),
            subscriptionId ?? null,
          ],
        );
      }
    }
  }

  if (event.type === "customer.subscription.deleted" || event.type === "customer.subscription.updated") {
    const subscription = event.data.object as Stripe.Subscription;
    const inactive =
      event.type === "customer.subscription.deleted" ||
      ["canceled", "unpaid", "past_due", "incomplete_expired"].includes(subscription.status);
    if (inactive) {
      await sql(`update contractor_slots set active = false where stripe_subscription_id = $1`, [subscription.id]);
      await sql(`update contractors set active = false where stripe_subscription_id = $1`, [subscription.id]);
    } else if (subscription.status === "active" || subscription.status === "trialing") {
      await sql(`update contractor_slots set active = true where stripe_subscription_id = $1`, [subscription.id]);
      await sql(`update contractors set active = true where stripe_subscription_id = $1`, [subscription.id]);
    }
  }

  return Response.json({ received: true });
}
