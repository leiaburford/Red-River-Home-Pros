import { isAdminRequest, unauthorized } from "@/lib/admin-auth";
import { sql } from "@/lib/db";

export async function GET(request: Request) {
  const admin = await isAdminRequest(request);
  if (!admin.ok) return unauthorized();

  const url = new URL(request.url);
  const trade = url.searchParams.get("trade") ?? "";
  const city = url.searchParams.get("city") ?? "";
  const status = url.searchParams.get("status") ?? "";

  const leads = await sql(
    `select id, created_at, name, phone, email, zip, city, trade, details, urgency, status, contractor_id, routing_note
     from leads
     where ($1 = '' or trade = $1)
       and ($2 = '' or city = $2)
       and ($3 = '' or status = $3)
     order by created_at desc
     limit 200`,
    [trade, city, status],
  );

  const slots = await sql(
    `select s.id, s.trade, s.coverage, s.city, s.parish, s.monthly_cents, s.active, s.stripe_subscription_id,
            c.business_name, c.email, c.webhook_url, c.notify_email, c.id as contractor_id
     from contractor_slots s
     join contractors c on c.id = s.contractor_id
     order by s.created_at desc`,
  );

  const requests = await sql(
    `select id, created_at, business_name, email, trade, coverage, city, parish, monthly_cents, status
     from contractor_requests
     order by created_at desc
     limit 50`,
  );

  const metricsRows = await sql<{ active_slots: string; mrr_cents: string; open_leads: string }>(
    `select
        (select count(*)::text from contractor_slots where active = true) as active_slots,
        (select coalesce(sum(monthly_cents),0)::text from contractor_slots where active = true) as mrr_cents,
        (select count(*)::text from leads where status in ('new','unassigned','routed')) as open_leads`,
  );

  return Response.json(
    {
      leads,
      slots,
      requests,
      metrics: {
        activeSlots: Number(metricsRows[0]?.active_slots ?? 0),
        mrrCents: Number(metricsRows[0]?.mrr_cents ?? 0),
        openLeads: Number(metricsRows[0]?.open_leads ?? 0),
      },
    },
    { headers: { "cache-control": "private, no-store" } },
  );
}

export async function PATCH(request: Request) {
  const admin = await isAdminRequest(request);
  if (!admin.ok) return unauthorized();
  const body = (await request.json().catch(() => null)) as { id?: string; status?: string } | null;
  if (!body?.id || !body.status || !["new", "routed", "unassigned", "closed"].includes(body.status)) {
    return Response.json({ error: "Invalid update." }, { status: 400 });
  }
  await sql(`update leads set status = $2 where id = $1`, [body.id, body.status]);
  return Response.json({ ok: true }, { headers: { "cache-control": "private, no-store" } });
}
