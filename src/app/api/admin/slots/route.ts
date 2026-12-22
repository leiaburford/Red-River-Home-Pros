import { isAdminRequest, unauthorized } from "@/lib/admin-auth";
import { isSafeWebhookUrl } from "@/lib/validation";
import { sql } from "@/lib/db";
import { slotIsTaken } from "@/lib/routing";
import { coveragePrice } from "@/lib/stripe";

export async function POST(request: Request) {
  const admin = await isAdminRequest(request);
  if (!admin.ok) return unauthorized();
  const body = (await request.json().catch(() => null)) as {
    businessName?: string;
    contactName?: string;
    email?: string;
    phone?: string;
    trade?: string;
    coverage?: "city" | "parish" | "nwla";
    city?: string;
    parish?: string;
    webhookUrl?: string;
    notifyEmail?: string;
  } | null;
  if (!body?.businessName || !body.email || !body.trade || !body.coverage) {
    return Response.json({ error: "Missing slot fields." }, { status: 400 });
  }
  if (body.webhookUrl && !isSafeWebhookUrl(body.webhookUrl)) {
    return Response.json({ error: "Webhook URL must be a public https address." }, { status: 400 });
  }
  const taken = await slotIsTaken({
    trade: body.trade,
    coverage: body.coverage,
    city: body.city,
    parish: body.parish,
  });
  if (taken) return Response.json({ error: "Slot already occupied." }, { status: 409 });

  const contractors = await sql<{ id: string }>(
    `insert into contractors (business_name, contact_name, email, phone, webhook_url, notify_email, active)
     values ($1,$2,$3,$4,$5,$6,true) returning id`,
    [
      body.businessName,
      body.contactName || body.businessName,
      body.email,
      body.phone || null,
      body.webhookUrl || null,
      body.notifyEmail || body.email,
    ],
  );
  const contractorId = contractors[0]?.id;
  await sql(
    `insert into contractor_slots (contractor_id, trade, coverage, city, parish, monthly_cents, active)
     values ($1,$2,$3,$4,$5,$6,true)`,
    [
      contractorId,
      body.trade,
      body.coverage,
      body.city || null,
      body.parish || null,
      coveragePrice(body.coverage),
    ],
  );
  return Response.json({ ok: true }, { headers: { "cache-control": "private, no-store" } });
}

export async function PATCH(request: Request) {
  const admin = await isAdminRequest(request);
  if (!admin.ok) return unauthorized();
  const body = (await request.json().catch(() => null)) as {
    contractorId?: string;
    webhookUrl?: string | null;
    notifyEmail?: string | null;
    active?: boolean;
    slotId?: string;
  } | null;
  if (!body?.contractorId && !body?.slotId) {
    return Response.json({ error: "Missing id." }, { status: 400 });
  }
  if (body.webhookUrl && !isSafeWebhookUrl(body.webhookUrl)) {
    return Response.json({ error: "Webhook URL must be a public https address." }, { status: 400 });
  }
  if (body.contractorId) {
    await sql(
      `update contractors
       set webhook_url = coalesce($2, webhook_url),
           notify_email = coalesce($3, notify_email),
           active = coalesce($4, active)
       where id = $1`,
      [body.contractorId, body.webhookUrl ?? null, body.notifyEmail ?? null, body.active ?? null],
    );
  }
  if (body.slotId && typeof body.active === "boolean") {
    await sql(`update contractor_slots set active = $2 where id = $1`, [body.slotId, body.active]);
  }
  return Response.json({ ok: true }, { headers: { "cache-control": "private, no-store" } });
}
