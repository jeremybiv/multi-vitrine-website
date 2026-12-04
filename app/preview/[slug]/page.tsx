import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getSiteBySlug } from "@/lib/db";
import SiteView from "@/components/SiteView";
import { previewOk } from "@/lib/preview-token";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<{ k?: string }> };

// Aperçu par slug : toujours noindex, utilisable sur *.vercel.app avant d'avoir un domaine racine.
export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const { slug } = await params;
  const site = previewOk(slug, (await searchParams).k) ? await getSiteBySlug(slug) : null;
  return { title: site ? `${site.content.nom} (aperçu)` : "Aperçu", robots: { index: false, follow: false } };
}

export default async function PreviewPage({ params, searchParams }: Props) {
  const { slug } = await params;
  if (!previewOk(slug, (await searchParams).k)) notFound();
  const site = await getSiteBySlug(slug);
  if (!site) notFound();
  return <SiteView site={{ ...site, demo: true }} />;
}
