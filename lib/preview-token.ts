import { createHmac, timingSafeEqual } from "node:crypto";

// Lien d'aperçu privé : /preview/<slug>?k=<jeton>. Actif dès que PREVIEW_SECRET est défini.
export function previewOk(slug: string, k: string | undefined): boolean {
  const secret = process.env.PREVIEW_SECRET;
  if (!secret) return true; // comportement historique tant que le secret n'est pas configuré
  const a = Buffer.from(createHmac("sha256", secret).update(slug).digest("hex").slice(0, 24));
  const b = Buffer.from(k ?? "");
  return a.length === b.length && timingSafeEqual(a, b);
}
