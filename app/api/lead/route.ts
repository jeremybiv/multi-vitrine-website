import { NextResponse } from "next/server";
import { z } from "zod";
import { sqlClient } from "@/lib/db";

const Body = z.object({
  siteId: z.string().uuid(),
  nom: z.string().min(1).max(120),
  email: z.string().email().max(200).optional().or(z.literal("")),
  telephone: z.string().max(40).optional().or(z.literal("")),
  message: z.string().min(1).max(2000),
  website: z.string().optional(), // honeypot
});

export async function POST(req: Request) {
  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "invalid" }, { status: 400 });
  const d = parsed.data;
  if (d.website) return NextResponse.json({ ok: true }); // bot : on fait semblant
  const sql = sqlClient();
  const site = await sql`select id from sites where id = ${d.siteId} and status in ('demo','live') limit 1`;
  if (!site.length) return NextResponse.json({ error: "unknown_site" }, { status: 404 });
  await sql`insert into leads (site_id, nom, email, telephone, message) values (${d.siteId}, ${d.nom}, ${d.email || null}, ${d.telephone || null}, ${d.message})`;
  return NextResponse.json({ ok: true });
}
