import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getSiteByHost } from "@/lib/db";
import SiteView from "@/components/SiteView";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ host: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { host } = await params;
  const site = await getSiteByHost(decodeURIComponent(host));
  if (!site) return {};
  const c = site.content;
  return {
    title: `${c.nom} | ${c.metier} à ${c.ville}`,
    description: c.accroche,
    robots: site.demo ? { index: false, follow: false } : undefined, // démos jamais indexées
  };
}

export default async function SitePage({ params }: Props) {
  const { host } = await params;
  const site = await getSiteByHost(decodeURIComponent(host));
  if (!site) notFound();
  return <SiteView site={site} />;
}
