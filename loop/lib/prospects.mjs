// Étapes 1 et 2 : liste régionale (registre public) puis score d'adéquation.
import { config, sansAccents } from "./util.mjs";

const BASE = () => process.env.REGISTRE_URL || "https://recherche-entreprises.api.gouv.fr/search";
const TRANCHES = { "01": "1-2", "02": "3-5", "03": "6-9", "11": "10-19", "12": "20-49" };
const pause = (ms) => new Promise((r) => setTimeout(r, ms));

export function normaliser(r) {
  const s = r.siege ?? {};
  // Non-diffusibles, opposés à la prospection et entreprises individuelles (personnes physiques) : exclus.
  if (r.etat_administratif !== "A" || r.statut_diffusion === "P" || r.opposition_diffusion_commerciale === true || String(r.nature_juridique) === "1000") return null;
  if (!config.codesPostaux.includes(s.code_postal)) return null;
  if (!config.effectifs.includes(r.tranche_effectif_salarie)) return null;
  return {
    siren: r.siren,
    nom: r.nom_raison_sociale || r.nom_complet,
    naf: s.activite_principale || r.activite_principale,
    commune: s.libelle_commune,
    codePostal: s.code_postal,
    adresse: s.adresse,
    effectif: TRANCHES[r.tranche_effectif_salarie],
    tranche: r.tranche_effectif_salarie,
    creation: r.date_creation,
  };
}

export function scorer(p, annee = new Date().getFullYear()) {
  let s = 40;
  s += { "01": 5, "02": 15, "03": 20, "11": 25, "12": 15 }[p.tranche] ?? 0;
  if (/^(25\.62|25\.|28\.|16\.23|43\.|81\.30)/.test(p.naf ?? "")) s += 20; // métiers cibles
  const age = annee - Number(String(p.creation ?? annee).slice(0, 4));
  s += age >= 10 ? 10 : age >= 3 ? 5 : 0;
  if (["74300", "74950", "74460", "74970"].includes(p.codePostal)) s += 5; // coeur de vallée
  return Math.min(100, s);
}

export async function lister() {
  const vus = new Map();
  for (const q of config.recherches) {
    for (let page = 1; page <= config.pagesParRecherche; page++) {
      const u = `${BASE()}?${new URLSearchParams({ q: sansAccents(q), departement: config.departement, etat_administratif: "A", per_page: "25", page: String(page) })}`;
      const r = await fetch(u, { signal: AbortSignal.timeout(20000) });
      if (!r.ok) throw new Error(`Registre : HTTP ${r.status} (${q}, page ${page})`);
      const j = await r.json();
      for (const e of j.results ?? []) {
        const p = normaliser(e);
        if (p && !vus.has(p.siren)) vus.set(p.siren, { ...p, score: scorer(p) });
      }
      if (page >= (j.total_pages ?? 1)) break;
      await pause(200); // limite du service : 7 requêtes par seconde
    }
  }
  return [...vus.values()].sort((a, b) => b.score - a.score);
}
