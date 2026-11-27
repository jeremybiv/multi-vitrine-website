import { z } from "zod";

// Contrat du JSON produit par Claude pour chaque site (jamais de code généré).
export const SiteContent = z.object({
  nom: z.string().min(2),
  metier: z.string().min(2),
  ville: z.string().min(2),
  accroche: z.string().min(10).max(140),
  description: z.string().min(40).max(600),
  services: z.array(z.object({ titre: z.string(), texte: z.string().max(240) })).min(3).max(8),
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
  // preset : menuiserie, plomberie, electricite, maconnerie, peinture, couverture, jardinage, chauffage, carrelage, serrurerie, defaut.
  // Absent = déduit automatiquement du métier.
  theme: z
    .object({ preset: z.string().optional(), couleur: z.string().regex(/^#[0-9a-fA-F]{6}$/).optional() })
    .default({}),
});
export type SiteContent = z.infer<typeof SiteContent>;
