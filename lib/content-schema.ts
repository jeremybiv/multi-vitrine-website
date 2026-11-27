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
  telephone: z.string().optional(),
  email: z.string().email().optional(),
  horaires: z.string().optional(),
  faq: z.array(z.object({ q: z.string(), r: z.string() })).max(6).default([]),
  theme: z.object({ couleur: z.string().regex(/^#[0-9a-fA-F]{6}$/).default("#1F6B4F") }).default({ couleur: "#1F6B4F" }),
});
export type SiteContent = z.infer<typeof SiteContent>;
