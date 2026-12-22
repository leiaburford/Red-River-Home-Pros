import { parishForCity } from "./catalog";
import { sql } from "./db";

export type SlotMatch = {
  slot_id: string;
  contractor_id: string;
  coverage: string;
  webhook_url: string | null;
  notify_email: string | null;
  email: string;
  business_name: string;
};

export async function findExclusiveContractor(trade: string, city: string) {
  const parish = parishForCity(city);
  const cityMatch = await sql<SlotMatch>(
    `select s.id as slot_id, c.id as contractor_id, s.coverage, c.webhook_url, c.notify_email, c.email, c.business_name
     from contractor_slots s
     join contractors c on c.id = s.contractor_id
     where s.active = true and c.active = true and s.trade = $1 and s.coverage = 'city' and s.city = $2
     limit 1`,
    [trade, city],
  );
  if (cityMatch[0]) return cityMatch[0];

  if (parish) {
    const parishMatch = await sql<SlotMatch>(
      `select s.id as slot_id, c.id as contractor_id, s.coverage, c.webhook_url, c.notify_email, c.email, c.business_name
       from contractor_slots s
       join contractors c on c.id = s.contractor_id
       where s.active = true and c.active = true and s.trade = $1 and s.coverage = 'parish' and s.parish = $2
       limit 1`,
      [trade, parish],
    );
    if (parishMatch[0]) return parishMatch[0];
  }

  const nwlaMatch = await sql<SlotMatch>(
    `select s.id as slot_id, c.id as contractor_id, s.coverage, c.webhook_url, c.notify_email, c.email, c.business_name
     from contractor_slots s
     join contractors c on c.id = s.contractor_id
     where s.active = true and c.active = true and s.trade = $1 and s.coverage = 'nwla'
     limit 1`,
    [trade],
  );
  return nwlaMatch[0] ?? null;
}

export async function slotIsTaken(input: {
  trade: string;
  coverage: string;
  city?: string | null;
  parish?: string | null;
}) {
  if (input.coverage === "city") {
    const rows = await sql<{ id: string }>(
      `select id from contractor_slots where active = true and trade = $1 and coverage = 'city' and city = $2 limit 1`,
      [input.trade, input.city],
    );
    return Boolean(rows[0]);
  }
  if (input.coverage === "parish") {
    const rows = await sql<{ id: string }>(
      `select id from contractor_slots where active = true and trade = $1 and coverage = 'parish' and parish = $2 limit 1`,
      [input.trade, input.parish],
    );
    return Boolean(rows[0]);
  }
  const rows = await sql<{ id: string }>(
    `select id from contractor_slots where active = true and trade = $1 and coverage = 'nwla' limit 1`,
    [input.trade],
  );
  return Boolean(rows[0]);
}
