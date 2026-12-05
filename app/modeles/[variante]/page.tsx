import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteView from "@/components/SiteView";
import { SiteContent } from "@/lib/content-schema";

// Vitrine des trois directions artistiques, avec des entreprises fictives (aucune base requise).
export const metadata: Metadata = { title: "Modèles", robots: { index: false, follow: false } };

const services = [
  { titre: "Étude et conseil", texte: "Visite sur place, relevé des besoins et proposition détaillée avant tout engagement." },
  { titre: "Fabrication", texte: "Réalisation sur mesure à l'atelier, avec des matériaux choisis pour le climat de montagne." },
  { titre: "Pose et suivi", texte: "Installation soignée, nettoyage du chantier et interlocuteur unique après la livraison." },
];

const EXEMPLES = {
  panorama: { nom: "Atelier Exemple", metier: "Paysagiste", immersif: { variante: "panorama", titre: "Du jardin. Jusqu'aux cimes.", chiffres: [{ valeur: "74", label: "Haute-Savoie, notre terrain" }, { valeur: "3", label: "étapes du devis à la pose" }] } },
  cadre: { nom: "Maison Exemple", metier: "Chauffagiste", immersif: { variante: "cadre", titre: "La chaleur face aux sommets", surtitre: "Respirez" } },
  crepuscule: { nom: "Usinage Exemple", metier: "Décolletage de précision", immersif: { variante: "crepuscule", titre: "La précision veille dans la vallée." } },
  cinema: { nom: "Fournil Exemple", metier: "Menuisier", immersif: { variante: "cinema", titre: "Le bois prend forme. À Cluses.", surtitre: "Menuiserie", histoire: [{ titre: "Le relevé", texte: "Les cotes et les contraintes du lieu sont notées sur place avant tout dessin." }, { titre: "L'atelier", texte: "Les pièces sont débitées, ajustées puis assemblées avant de partir en pose." }, { titre: "La pose", texte: "Installation, réglages et nettoyage, puis un dernier tour avec vous." }] } },
  althea: { nom: "Menuiserie Exemple", metier: "Menuisier", modele: "althea", vitrine: { marque: "EXEMPLE", sousMarque: "Menuiserie", sousTitre: "Fenêtres, portes, volets : conception, fabrication, pose" }, equipe: [{ nom: "Camille Exemple", role: "Gérance", texte: "Interlocuteur des projets, du devis à la réception." }, { nom: "Alex Exemple", role: "Pose", texte: "Installation et réglages sur le chantier." }, { nom: "Sam Exemple", role: "Atelier", texte: "Préparation et ajustage des menuiseries." }] },
  "althea-cinema": { nom: "Menuiserie Exemple", metier: "Menuisier", modele: "althea", immersif: { variante: "cinema" }, vitrine: { marque: "EXEMPLE", sousMarque: "Menuiserie", sousTitre: "Fenêtres, portes, volets : conception, fabrication, pose" }, equipe: [{ nom: "Camille Exemple", role: "Gérance", texte: "Interlocuteur des projets, du devis à la réception." }, { nom: "Alex Exemple", role: "Pose", texte: "Installation et réglages sur le chantier." }, { nom: "Sam Exemple", role: "Atelier", texte: "Préparation et ajustage des menuiseries." }] },
} as const;

export default async function Modele({ params }: { params: Promise<{ variante: string }> }) {
  const { variante } = await params;
  if (!Object.hasOwn(EXEMPLES, variante)) notFound();
  const e = EXEMPLES[variante as keyof typeof EXEMPLES];
  const content = SiteContent.parse({
    ...e,
    ville: "Cluses",
    accroche: "Un savoir-faire local, du premier croquis à la livraison.",
    description: "Entreprise fictive servant à présenter le modèle. Une équipe de la vallée de l'Arve qui accompagne particuliers et professionnels.",
    services,
    zone: ["Cluses", "Bonneville", "Sallanches", "Scionzier"],
  });
  return <SiteView site={{ id: "00000000-0000-0000-0000-000000000000", slug: `modele-${variante}`, content, demo: true }} />;
}
