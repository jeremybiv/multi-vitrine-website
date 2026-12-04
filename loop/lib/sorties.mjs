// Étapes 7 à 10 : aperçu privé, Google Sheet, brouillon de prise de contact.
import { createHmac } from "node:crypto";

export async function publier(slug, statut, contenu) {
  const base = (process.env.APP_URL || "").replace(/\/$/, "");
  const headers = { "Content-Type": "application/json", Authorization: `Bearer ${process.env.ADMIN_API_KEY}` };
  const bypass = process.env.VERCEL_AUTOMATION_BYPASS_SECRET;
  if (bypass) headers["x-vercel-protection-bypass"] = bypass;
  const r = await fetch(`${base}/api/admin/sites`, { method: "POST", headers, body: JSON.stringify({ slug, status: statut, content: contenu }), signal: AbortSignal.timeout(30000) });
  if (!r.ok) throw new Error(`Publication ${slug} : HTTP ${r.status}`);
  const k = process.env.PREVIEW_SECRET ? `?k=${createHmac("sha256", process.env.PREVIEW_SECRET).update(slug).digest("hex").slice(0, 24)}` : "";
  return `${base}/preview/${slug}${k}`;
}

async function sheet(action, corps = {}) {
  const r = await fetch(process.env.SHEET_WEBHOOK_URL, {
    method: "POST",
    headers: { "Content-Type": "text/plain" },
    body: JSON.stringify({ secret: process.env.SHEET_SECRET, action, ...corps }),
    signal: AbortSignal.timeout(60000),
  });
  const t = await r.text();
  let j;
  try { j = JSON.parse(t); } catch { throw new Error(`Sheet : réponse inattendue (HTTP ${r.status}). Vérifier le déploiement Apps Script.`); }
  if (!j.ok) throw new Error(`Sheet : ${j.erreur}`);
  return j;
}
export const ecrireLigne = (ligne) => sheet("upsert", { ligne: { ...ligne, maj: new Date().toISOString().slice(0, 16).replace("T", " ") } });
export const lireLignes = async () => (await sheet("list")).lignes;
export const journal = (etape, siren, message) => sheet("log", { entree: [new Date().toISOString(), etape, siren, message] });
export const effacerDecision = (siren) => sheet("reset", { siren });

export function brouillon(p, r, brief, lien) {
  const objet = `Une maquette de site pour ${p.nom}`;
  const corps = `Bonjour,

${brief.accrocheMail}

J'ai préparé une maquette pour ${p.nom}, visible uniquement avec ce lien :
${lien}

Rien n'est publié. Si elle vous intéresse, je vous propose 15 minutes pour l'ajuster avec vos photos et vos informations.

Bien cordialement,
${process.env.EXPEDITEUR || ""}

Vos coordonnées proviennent ${r.email ? `de ${r.emailSource}` : "du registre public des entreprises"}. Répondez « stop » et je ne vous recontacterai pas ; la maquette sera supprimée.`;
  return { objet, corps };
}
