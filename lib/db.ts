import { neon } from "@neondatabase/serverless";
import { SiteContent } from "./content-schema";

export async function getSiteByHost(host: string): Promise<{ content: SiteContent; demo: boolean } | null> {
  const url = process.env.DATABASE_URL;
  if (!url) return null;
  const sql = neon(url);
  const root = (process.env.ROOT_DOMAIN ?? "").toLowerCase();
  const isDemo = root !== "" && host.endsWith(`.${root}`);
  const rows = isDemo
    ? await sql`select content from sites where slug = ${host.slice(0, -(root.length + 1))} and status in ('demo','live') limit 1`
    : await sql`select s.content from domains d join sites s on s.id = d.site_id where d.hostname = ${host} and s.status = 'live' limit 1`;
  if (!rows.length) return null;
  return { content: SiteContent.parse(rows[0].content), demo: isDemo };
}
