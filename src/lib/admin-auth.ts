import { getIdentity } from "../../cursor/identity.js";

const COOKIE = "rrhp_admin";

export function adminCookieName() {
  return COOKIE;
}

export async function isAdminRequest(request: Request) {
  const identity = await getIdentity(request);
  if (identity.verified) return { ok: true as const, via: "identity" as const, identity };

  const expected = process.env.ADMIN_TOKEN?.trim() ?? "";
  if (!expected) return { ok: false as const, via: "none" as const };

  const header = request.headers.get("authorization") ?? "";
  const bearer = header.toLowerCase().startsWith("bearer ") ? header.slice(7).trim() : "";
  const cookie = request.headers
    .get("cookie")
    ?.split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${COOKIE}=`))
    ?.slice(COOKIE.length + 1);
  const cookieToken = cookie ? decodeURIComponent(cookie) : "";

  if (bearer === expected || cookieToken === expected) {
    return { ok: true as const, via: "token" as const };
  }
  return { ok: false as const, via: "none" as const };
}

export function unauthorized() {
  return Response.json({ error: "unauthorized" }, { status: 401, headers: { "cache-control": "private, no-store" } });
}
