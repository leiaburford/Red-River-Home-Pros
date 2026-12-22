import { adminCookieName } from "@/lib/admin-auth";

export async function POST(request: Request) {
  const expected = process.env.ADMIN_TOKEN?.trim() ?? "";
  if (!expected) {
    return Response.json({ error: "Admin token is not configured." }, { status: 503 });
  }
  const body = (await request.json().catch(() => null)) as { token?: string } | null;
  if (!body?.token || body.token !== expected) {
    return Response.json({ error: "Invalid token." }, { status: 401 });
  }
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  const response = Response.json({ ok: true });
  response.headers.append(
    "set-cookie",
    `${adminCookieName()}=${encodeURIComponent(expected)}; Path=/; HttpOnly; SameSite=Lax${secure}`,
  );
  return response;
}
