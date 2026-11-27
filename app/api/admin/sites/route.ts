import { NextResponse } from "next/server";
import { z } from "zod";
import { SiteContent } from "@/lib/content-schema";
import { sqlClient } from "@/lib/db";
import { isAdmin } from "@/lib/admin";

const Body = z.object({
  slug: z.string().regex(/^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?$/),
  status: z.enum(["draft", "demo", "live", "archived"]).default("demo"),
  prospectId: z.string().uuid().optional(),
  content: SiteContent,
});

// Création ou mise à jour d'un site par l'agent : le JSON est validé par le schéma Zod avant écriture.
export async function POST(req: Request) {
  if (!isAdmin(req)) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "invalid", details: parsed.error.flatten() }, { status: 400 });
  const { slug, status, prospectId, content } = parsed.data;
  const sql = sqlClient();
  const rows = await sql`
    insert into sites (slug, status, content, prospect_id)
    values (${slug}, ${status}, ${JSON.stringify(content)}::jsonb, ${prospectId ?? null})
    on conflict (slug) do update set status = excluded.status, content = excluded.content, updated_at = now()
    returning id, slug, status`;
  return NextResponse.json(rows[0]);
}
