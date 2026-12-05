import { z } from "zod";

// Contrat du JSON produit par Claude pour chaque site (jamais de code généré).
export const SiteContent = z.object({
  nom: z.string().min(2),
  metier: z.string().min(2),
  ville: z.string().min(2),
  accroche: z.string().min(10).max(140),
  description: z.string().min(40).max(600),
  services: z.array(z.object({ titre: z.string(), texte: z.string().max(240), detail: z.string().max(600).optional(), points: z.array(z.string().max(60)).max(6).optional() })).min(2).max(8), // 2 suffisent : un dossier pauvre ne doit pas obliger à inventer une 3e prestation
  zone: z.array(z.string()).max(12).default([]),
  adresse: z.string().max(200).optional(),
  anciennete: z.string().max(60).optional(), // ex. "depuis plus de 20 ans"
  equipe: z.array(z.object({ nom: z.string(), role: z.string(), texte: z.string().max(200).optional() })).max(4).default([]),
  // URLs https des photos du client (hero = 1re, puis cartes services). Absent = photos par défaut du métier.
  photos: z.array(z.string().url().startsWith("https://")).max(6).default([]),
  telephone: z.string().optional(),
  email: z.string().email().optional(),
  horaires: z.string().optional(),
  faq: z.array(z.object({ q: z.string(), r: z.string() })).max(6).default([]),
  // preset : menuiserie, plomberie, electricite, maconnerie, peinture, couverture, jardinage, chauffage, carrelage, serrurerie, industrie, hotel, defaut.
  // Absent = déduit automatiquement du métier.
  // Hero immersif et récit au scroll (tout est optionnel : un ancien contenu reste valide).
  immersif: z
    .object({
      variante: z.enum(["panorama", "cadre", "crepuscule", "cinema"]).optional(),
      titre: z.string().min(8).max(60).optional(), // gros titre, ex. "Usiné au micron. Au pied du Môle."
      chapo: z.string().min(30).max(200).optional(),
      surtitre: z.string().max(40).optional(),
      chiffres: z.array(z.object({ valeur: z.string().max(8), label: z.string().max(48) })).max(3).default([]),
      film: z.string().url().startsWith("https://").optional(), // boucle MP4 muette de quelques secondes
      filmImage: z.string().url().startsWith("https://").optional(), // image fixe : chargement et mouvement réduit
      filmMention: z.string().max(60).optional(), // ex. "Vidéo d'illustration générée par IA" (obligatoire si IA)
      histoire: z.array(z.object({ titre: z.string().max(60), texte: z.string().max(280), photo: z.string().url().startsWith("https://").optional() })).max(4).default([]),
    })
    .default({}),
  // Gabarit de page. Absent = gabarit immersif historique. "althea" = copie de la maquette Lovable Althea.
  modele: z.enum(["althea"]).optional(),
  // Textes propres au gabarit "althea" (tous facultatifs). Photos : 1re = hero, puis une par prestation.
  vitrine: z
    .object({
      marque: z.string().max(30).optional(), // logo, ex. "ALTHEA"
      sousMarque: z.string().max(40).optional(), // ex. "Menuiserie"
      sousTitre: z.string().max(140).optional(), // sous le titre du hero
      libelle: z.string().max(24).optional(), // "Produits" par défaut
      introServices: z.string().max(160).optional(),
      introEquipe: z.string().max(200).optional(),
      introContact: z.string().max(200).optional(),
      pied: z.string().max(300).optional(),
      reseaux: z.object({ facebook: z.string().url().startsWith("https://").optional(), instagram: z.string().url().startsWith("https://").optional(), linkedin: z.string().url().startsWith("https://").optional() }).default({}),
      espacePro: z.string().url().startsWith("https://").optional(),
    })
    .default({}),
  theme: z
    .object({ preset: z.string().optional(), couleur: z.string().regex(/^#[0-9a-fA-F]{6}$/).optional() })
    .default({}),
});
export type SiteContent = z.infer<typeof SiteContent>;
