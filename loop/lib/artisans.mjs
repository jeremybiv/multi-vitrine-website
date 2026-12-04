// Normalisation de la liste d'artisans (aucune dépendance à la configuration).
const sans = (s) => String(s ?? "").normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

// Répare un texte UTF-8 relu en latin-1 ("MaÃ§on" -> "Maçon").
export function reparer(s) {
  if (!/[ÃÂ]/.test(s) || /[^\u0000-ÿ]/.test(s)) return s;
  const r = Buffer.from(s, "latin1").toString("utf8");
  return r.includes("�") ? s : r;
}

// Seuls les métiers artisanaux reconnus passent.
const METIERS = [
  [/carrel/, "Carreleur"], [/chauff|climati/, "Chauffagiste"], [/couvr|toitur|zingu/, "Couvreur"], [/electric/, "Électricien"],
  [/macon|construction bat|gros.?oeuvre/, "Maçon"], [/menuis|ebenist|charpent/, "Menuisier"], [/paysag|jardin/, "Paysagiste"],
  [/peint/, "Peintre"], [/plomb/, "Plombier"], [/platr|plaqu/, "Plâtrier"], [/serrur|metall|ferron/, "Serrurier"], [/facad|isolation/, "Façadier"],
];
export const metierArtisan = (m) => METIERS.find(([re]) => re.test(sans(reparer(String(m ?? "")))))?.[1] ?? null;

const texte = (v) => reparer(String(v ?? "")).trim();

export function nettoyer(lignes) {
  const vus = new Map();
  for (const l of lignes) {
    const siren = String(l.siren ?? "").replace(/\D/g, "");
    const metier = metierArtisan(l.metier);
    if (siren.length !== 9 || !metier || !texte(l.nom)) continue;
    const cp = String(l.code_postal ?? l.codePostal ?? "").replace(/\D/g, "");
    const a = {
      siren, nom: texte(l.nom), metier, ville: texte(l.ville), code_postal: cp ? cp.padStart(5, "0") : "",
      telephone: texte(l.telephone), email: texte(l.email).toLowerCase(), site_url_web: texte(l.site_url_web),
      statut_contact: texte(l.statut_contact), matched_google: texte(l.matched_google),
    };
    // En cas de doublon, la ligne la mieux renseignée gagne.
    const richesse = (x) => Object.values(x).filter(Boolean).length;
    if (!vus.has(siren) || richesse(a) > richesse(vus.get(siren))) vus.set(siren, a);
  }
  return [...vus.values()];
}
