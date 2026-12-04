// Thèmes par type d'artisan : couleurs + polices "basiques" (piles système, aucun chargement externe).
export type Theme = {
  id: string;
  primary: string; // couleur dominante (hero, footer, titres)
  accent: string; // liens, détails, avatars
  soft: string; // fond de section alternée
  heading: string; // pile de polices des titres
  body: string; // pile de polices du texte
  photos: string[]; // identifiants Pexels (licence libre) : [0] = hero, la suite = cartes services
};

// Photos par défaut, remplaçables par content.photos (URLs) quand le client fournit les siennes.
export const pexels = (id: string, w = 1600) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

const SANS = `Inter, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`;
const GEO = `Montserrat, "Trebuchet MS", "Segoe UI", Verdana, sans-serif`;
const SERIF = `Georgia, "Times New Roman", Times, serif`;
const IMPACT = `"Arial Black", "Helvetica Neue", Arial, sans-serif`;

export const THEMES: Record<string, Theme> = {
  menuiserie: { id: "menuiserie", primary: "#4A3728", accent: "#B8793A", soft: "#F7F3EE", heading: GEO, body: SANS, photos: ["313776", "6790977", "6790091"] },
  plomberie: { id: "plomberie", primary: "#0F4C81", accent: "#1E90C8", soft: "#EEF4FA", heading: GEO, body: SANS, photos: ["6419128", "29226620", "7859953"] },
  electricite: { id: "electricite", primary: "#1F2933", accent: "#E8A317", soft: "#F5F5F2", heading: IMPACT, body: SANS, photos: ["20500461"] },
  maconnerie: { id: "maconnerie", primary: "#4B4F54", accent: "#D9622B", soft: "#F4F4F3", heading: IMPACT, body: SANS, photos: ["10383579", "7261621", "32913797", "10383572"] },
  peinture: { id: "peinture", primary: "#1F6F6B", accent: "#E4572E", soft: "#EFF7F6", heading: GEO, body: SANS, photos: ["5691471", "6474471", "1917849", "5691597"] },
  couverture: { id: "couverture", primary: "#3B4A5A", accent: "#B23A3A", soft: "#F2F4F6", heading: SERIF, body: SANS, photos: ["9431615", "31763541", "15562216"] },
  jardinage: { id: "jardinage", primary: "#2F6B3F", accent: "#8DB33A", soft: "#F1F7EE", heading: SERIF, body: SANS, photos: ["5231048"] },
  chauffage: { id: "chauffage", primary: "#8A2D1F", accent: "#E07B2E", soft: "#FBF2EE", heading: GEO, body: SANS, photos: ["7859953", "29226620"] },
  carrelage: { id: "carrelage", primary: "#2E4057", accent: "#4DA3A3", soft: "#F0F4F7", heading: SERIF, body: SANS, photos: [] },
  serrurerie: { id: "serrurerie", primary: "#22313F", accent: "#C0392B", soft: "#F2F3F4", heading: IMPACT, body: SANS, photos: [] },
  industrie: { id: "industrie", primary: "#1B2430", accent: "#E9B568", soft: "#F2F3F5", heading: GEO, body: SANS, photos: [] },
  hotel: { id: "hotel", primary: "#22304F", accent: "#E9B568", soft: "#F4F1EC", heading: SERIF, body: SANS, photos: [] },
  defaut: { id: "defaut", primary: "#2B3A4A", accent: "#2E86AB", soft: "#F3F5F7", heading: GEO, body: SANS, photos: [] },
};

// Mots-clés (sans accents, minuscules) -> thème.
const RULES: [RegExp, string][] = [
  [/decollet|usinage|mecani|precision|industri|tournage|fraisage/, "industrie"],
  [/hotel|chalet|spa\b|restaurant|gite|hebergement/, "hotel"],
  [/menuis|ebenist|charpent|bois/, "menuiserie"],
  [/plomb|sanitaire|depann.*eau/, "plomberie"],
  [/electri/, "electricite"],
  [/macon|gros.?oeuvre|facad|terrass/, "maconnerie"],
  [/peintr|platr|decorat|revetement/, "peinture"],
  [/couvr|zingu|toitur/, "couverture"],
  [/jardin|paysag|espaces?.verts|elag/, "jardinage"],
  [/chauff|climati|pompe.a.chaleur|ramon|poele/, "chauffage"],
  [/carrel|sol|parquet/, "carrelage"],
  [/serrur|metall|ferron|soud/, "serrurerie"],
];

const strip = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

export function resolveTheme(metier: string, preset?: string, couleur?: string): Theme {
  const base = (preset && THEMES[preset]) || THEMES[RULES.find(([re]) => re.test(strip(metier)))?.[1] ?? "defaut"];
  // Une couleur explicite (hex) remplace la couleur dominante du thème.
  return couleur && /^#[0-9a-fA-F]{6}$/.test(couleur) && !preset && couleur.toLowerCase() !== "#1f6b4f"
    ? { ...base, primary: couleur }
    : base;
}

export type Variante = "panorama" | "cadre" | "crepuscule" | "cinema";

// Direction artistique du hero quand le contenu n'en impose pas.
const VARIANTES: Record<string, Variante> = {
  industrie: "crepuscule", menuiserie: "crepuscule", couverture: "crepuscule", serrurerie: "crepuscule", electricite: "crepuscule",
  plomberie: "cadre", chauffage: "cadre", carrelage: "cadre", peinture: "cadre", hotel: "cadre",
};
export const resolveVariante = (themeId: string, choisie?: Variante): Variante => choisie ?? VARIANTES[themeId] ?? "panorama";
