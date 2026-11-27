import { neon } from "@neondatabase/serverless";
import { SiteContent } from "./content-schema";

export type SiteRecord = { id: string; slug: string; content: SiteContent; demo: boolean };

export function sqlClient() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL manquant");
  return neon(url);
}

function rootDomain() {
  return (process.env.ROOT_DOMAIN ?? "").toLowerCase();
}

// Résout un hostname : sous-domaine de démo (slug.ROOT_DOMAIN) ou domaine client vérifié.
export async function getSiteByHost(host: string): Promise<SiteRecord | null> {
  if (!process.env.DATABASE_URL) return null;
  const sql = sqlClient();
  const root = rootDomain();
  const isDemo = root !== "" && host.endsWith(`.${root}`);
  const rows = isDemo
    ? await sql`select id, slug, content from sites where slug = ${host.slice(0, -(root.length + 1))} and status in ('demo','live') limit 1`
    : await sql`select s.id, s.slug, s.content from domains d join sites s on s.id = d.site_id where d.hostname = ${host} and s.status = 'live' limit 1`;
  if (!rows.length) return null;
  return { id: rows[0].id, slug: rows[0].slug, content: SiteContent.parse(rows[0].content), demo: isDemo };
}

// Aperçu par slug (fonctionne sur *.vercel.app, avant d'avoir un domaine racine). Toujours en démo / noindex.
export async function getSiteBySlug(slug: string): Promise<SiteRecord | null> {
  if (!process.env.DATABASE_URL) return null;
  const sql = sqlClient();
  const rows = await sql`select id, slug, content from sites where slug = ${slug} and status in ('draft','demo','live') limit 1`;
  if (!rows.length) return null;
  return { id: rows[0].id, slug: rows[0].slug, content: SiteContent.parse(rows[0].content), demo: true };
}
