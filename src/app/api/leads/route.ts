import { leadSchema } from "@/lib/validation";
import { clientIp, enforceRateLimit, hashIp } from "@/lib/rate-limit";
import { sql } from "@/lib/db";
import { findExclusiveContractor } from "@/lib/routing";
import { deliverLead } from "@/lib/notify";

export async function POST(request: Request) {
  const ip = clientIp(request);
  const limit = await enforceRateLimit(`lead:${hashIp(ip)}`);
  if (!limit.allowed) {
    return Response.json({ error: "Too many requests. Try again later." }, { status: 429 });
  }

  const body = await request.json().catch(() => null);
  if (body && typeof body === "object" && "company" in body && String((body as { company?: string }).company || "").trim()) {
    return Response.json({ ok: true });
  }

  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json({ error: "Please complete every required field, including consent." }, { status: 400 });
  }

  const lead = parsed.data;
  const inserted = await sql<{ id: string }>(
    `insert into leads (name, phone, email, zip, city, trade, details, urgency, tcpa_consent, status, ip_hash, source_path)
     values ($1,$2,$3,$4,$5,$6,$7,$8,$9,'new',$10,$11)
     returning id`,
    [
      lead.name,
      lead.phone,
      lead.email,
      lead.zip,
      lead.city,
      lead.trade,
      lead.details,
      lead.urgency,
      true,
      hashIp(ip),
      lead.sourcePath ?? null,
    ],
  );
  const id = inserted[0]?.id;
  if (!id) {
    return Response.json({ error: "Could not store the request." }, { status: 500 });
  }

  const contractor = await findExclusiveContractor(lead.trade, lead.city);
  const status = contractor ? "routed" : "unassigned";
  await sql(
    `update leads set status = $2, contractor_id = $3, routed_at = case when $2 = 'routed' then now() else null end, routing_note = $4 where id = $1`,
    [id, status, contractor?.contractor_id ?? null, contractor ? `matched_${contractor.coverage}` : "no_active_slot"],
  );
  await sql(`insert into lead_events (lead_id, kind, detail) values ($1, $2, $3)`, [
    id,
    status,
    contractor ? contractor.business_name : "unassigned",
  ]);

  const notes = await deliverLead(
    {
      id,
      name: lead.name,
      phone: lead.phone,
      email: lead.email,
      zip: lead.zip,
      city: lead.city,
      trade: lead.trade,
      details: lead.details,
      urgency: lead.urgency,
    },
    contractor,
  );
  await sql(`insert into lead_events (lead_id, kind, detail) values ($1, 'notify', $2)`, [id, notes.join(",")]);

  return Response.json({ ok: true, id, status });
}
