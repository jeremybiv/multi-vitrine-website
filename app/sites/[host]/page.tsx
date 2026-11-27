import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getSiteByHost } from "@/lib/db";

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
  const c = site.content;
  const couleur = c.theme.couleur;
  return (
    <main style={{ maxWidth: 860, margin: "0 auto", padding: "40px 20px" }}>
      <header style={{ borderBottom: `4px solid ${couleur}`, paddingBottom: 16 }}>
        <h1 style={{ margin: 0 }}>{c.nom}</h1>
        <p style={{ margin: "8px 0 0", color: couleur, fontWeight: "bold" }}>{c.metier} à {c.ville}</p>
      </header>
      <section style={{ padding: "24px 0" }}>
        <h2>{c.accroche}</h2>
        <p style={{ lineHeight: 1.6 }}>{c.description}</p>
      </section>
      <section>
        <h2>Nos services</h2>
        <ul style={{ paddingLeft: 20, lineHeight: 1.6 }}>
          {c.services.map((s) => (<li key={s.titre}><strong>{s.titre}</strong> : {s.texte}</li>))}
        </ul>
      </section>
      {c.telephone && (
        <p style={{ marginTop: 32 }}>
          <a href={`tel:${c.telephone.replace(/\s/g, "")}`} style={{ background: couleur, color: "#FFFFFF", padding: "12px 24px", borderRadius: 6, textDecoration: "none", fontWeight: "bold" }}>
            Appeler {c.telephone}
          </a>
        </p>
      )}
    </main>
  );
}
