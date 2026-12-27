import { isAdminRequest, unauthorized } from "@/lib/admin-auth";
import { sql } from "@/lib/db";

function csvEscape(value: unknown) {
  const text = String(value ?? "");
  if (/[",\n]/.test(text)) return `"${text.replaceAll('"', '""')}"`;
  return text;
}

export async function GET(request: Request) {
  const admin = await isAdminRequest(request);
  if (!admin.ok) return unauthorized();
  const url = new URL(request.url);
  const trade = url.searchParams.get("trade") ?? "";
  const city = url.searchParams.get("city") ?? "";
  const status = url.searchParams.get("status") ?? "";
  const leads = await sql<Record<string, unknown>>(
    `select created_at, name, phone, email, zip, city, trade, urgency, status, details
     from leads
     where ($1 = '' or trade = $1)
       and ($2 = '' or city = $2)
       and ($3 = '' or status = $3)
     order by created_at desc`,
    [trade, city, status],
  );
  const header = ["created_at", "name", "phone", "email", "zip", "city", "trade", "urgency", "status", "details"];
  const lines = [header.join(",")].concat(
    leads.map((lead) => header.map((key) => csvEscape(lead[key])).join(",")),
  );
  return new Response(lines.join("\n"), {
    headers: {
      "content-type": "text/csv; charset=utf-8",
      "content-disposition": "attachment; filename=leads.csv",
      "cache-control": "private, no-store",
    },
  });
}
