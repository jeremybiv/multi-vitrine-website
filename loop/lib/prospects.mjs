// Étapes 1 et 2 : liste régionale d'artisans (JSON du dépôt), score, puis contrôle au registre public.
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import { config, RACINE } from "./util.mjs";
import { nettoyer } from "./artisans.mjs";

const BASE = () => process.env.REGISTRE_URL || "https://recherche-entreprises.api.gouv.fr/search";
const TRANCHES = { "00": "0", "01": "1-2", "02": "3-5", "03": "6-9", "11": "10-19", "12": "20-49" };

export function scorer(a) {
  let s = 40;
  if (!a.site_url_web) s += 25; // pas de site : cible prioritaire
  if (a.email) s += 15;
  if (a.telephone) s += 10;
  if (config.codesPostauxPrioritaires.includes(a.code_postal)) s += 10;
  if (a.statut_contact === "introuvable") s -= 5;
  return Math.max(0, Math.min(100, s));
}

export function lister() {
  const f = resolve(RACINE, process.env.ARTISANS_JSON || config.source);
  if (!existsSync(f)) throw new Error(`Liste absente : ${f} (npm run boucle:importer -- artisans.csv)`);
  const brut = JSON.parse(readFileSync(f, "utf8"));
  return nettoyer(Array.isArray(brut) ? brut : (brut.artisans ?? []))
    .filter((a) => !config.metiers.length || config.metiers.includes(a.metier))
    // Seulement les artisans qui ont déjà un site ou une fiche Google.
    .filter((a) => !config.exigerPresenceEnLigne || a.site_url_web || a.matched_google)
    .map((a) => ({ ...a, score: scorer(a) }))
    .sort((a, b) => b.score - a.score || a.siren.localeCompare(b.siren));
}

// Fiche officielle : renvoie { prospect } ou { exclu: motif }. Une panne lève une erreur (rien n'est construit sans contrôle).
export function croiser(a, r) {
  if (!r) return { exclu: "SIREN introuvable au registre" };
  if (r.etat_administratif !== "A") return { exclu: "Entreprise fermée" };
  if (r.statut_diffusion === "P") return { exclu: "Entreprise non diffusible" };
  if (r.opposition_diffusion_commerciale === true) return { exclu: "Opposée à la prospection" };
  if (String(r.nature_juridique) === "1000" && !config.inclureEntreprisesIndividuelles) return { exclu: "Entreprise individuelle (voir config)" };
  const s = r.siege ?? {};
  return {
    prospect: {
      ...a,
      commune: s.libelle_commune || a.ville,
      codePostal: s.code_postal || a.code_postal,
      adresse: s.adresse || "",
      naf: s.activite_principale || r.activite_principale || "",
      effectif: TRANCHES[r.tranche_effectif_salarie] ?? "",
      creation: r.date_creation,
    },
  };
}

export async function verifierRegistre(a) {
  const r = await fetch(`${BASE()}?${new URLSearchParams({ q: a.siren, per_page: "1" })}`, { signal: AbortSignal.timeout(20000) });
  if (!r.ok) throw new Error(`Registre : HTTP ${r.status}`);
  const j = await r.json();
  return croiser(a, (j.results ?? []).find((e) => e.siren === a.siren));
}
