import { timingSafeEqual } from "node:crypto";

// Authentification de l'API admin (appelée par l'agent). Échoue fermé si ADMIN_API_KEY n'est pas défini.
export function isAdmin(req: Request): boolean {
  const key = process.env.ADMIN_API_KEY;
  if (!key || key.length < 24) return false;
  const given = (req.headers.get("authorization") ?? "").replace(/^Bearer\s+/i, "");
  const a = Buffer.from(given);
  const b = Buffer.from(key);
  return a.length === b.length && timingSafeEqual(a, b);
}
