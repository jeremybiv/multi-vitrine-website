import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getSiteBySlug } from "@/lib/db";
import SiteView from "@/components/SiteView";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

// Aperçu par slug : toujours noindex, utilisable sur *.vercel.app avant d'avoir un domaine racine.
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const site = await getSiteBySlug(slug);
  return { title: site ? `${site.content.nom} (aperçu)` : "Aperçu", robots: { index: false, follow: false } };
}

export default async function PreviewPage({ params }: Props) {
  const { slug } = await params;
  const site = await getSiteBySlug(slug);
  if (!site) notFound();
  return <SiteView site={{ ...site, demo: true }} />;
}
