import { NextResponse } from "next/server";
import { z } from "zod";
import { sqlClient } from "@/lib/db";
import { isAdmin } from "@/lib/admin";

const HOSTNAME = /^(?=.{4,253}$)([a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,}$/;
const Body = z.object({ slug: z.string(), hostname: z.string().toLowerCase().regex(HOSTNAME) });

function vercel(path: string, init?: RequestInit) {
  const team = process.env.VERCEL_TEAM_ID ? `?teamId=${process.env.VERCEL_TEAM_ID}` : "";
  return fetch(`https://api.vercel.com${path}${team}`, {
    ...init,
    headers: { Authorization: `Bearer ${process.env.VERCEL_TOKEN}`, "Content-Type": "application/json", ...(init?.headers ?? {}) },
  });
}

// POST : rattache un domaine client à un site (base + projet Vercel). Renvoie le CNAME à poser chez le client.
export async function POST(req: Request) {
  if (!isAdmin(req)) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  if (!process.env.VERCEL_TOKEN || !process.env.VERCEL_PROJECT_ID) return NextResponse.json({ error: "vercel_not_configured" }, { status: 503 });
  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "invalid" }, { status: 400 });
  const { slug, hostname } = parsed.data;
  const sql = sqlClient();
  const site = await sql`select id from sites where slug = ${slug} limit 1`;
  if (!site.length) return NextResponse.json({ error: "unknown_site" }, { status: 404 });
  const res = await vercel(`/v10/projects/${process.env.VERCEL_PROJECT_ID}/domains`, { method: "POST", body: JSON.stringify({ name: hostname }) });
  const data = await res.json();
  if (!res.ok && data?.error?.code !== "domain_already_in_use") return NextResponse.json({ error: "vercel_error", details: data?.error }, { status: 502 });
  await sql`insert into domains (site_id, hostname, verified) values (${site[0].id}, ${hostname}, ${Boolean(data?.verified)}) on conflict (hostname) do nothing`;
  return NextResponse.json({ hostname, verified: Boolean(data?.verified), dns: { type: "CNAME", name: hostname, value: "cname.vercel-dns.com" }, verification: data?.verification ?? [] });
}

// GET ?hostname=... : interroge Vercel et met à jour le statut de vérification.
export async function GET(req: Request) {
  if (!isAdmin(req)) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  if (!process.env.VERCEL_TOKEN || !process.env.VERCEL_PROJECT_ID) return NextResponse.json({ error: "vercel_not_configured" }, { status: 503 });
  const hostname = new URL(req.url).searchParams.get("hostname")?.toLowerCase() ?? "";
  if (!HOSTNAME.test(hostname)) return NextResponse.json({ error: "invalid" }, { status: 400 });
  const res = await vercel(`/v9/projects/${process.env.VERCEL_PROJECT_ID}/domains/${hostname}`);
  const data = await res.json();
  if (!res.ok) return NextResponse.json({ error: "vercel_error", details: data?.error }, { status: 502 });
  if (data.verified) await sqlClient()`update domains set verified = true where hostname = ${hostname}`;
  return NextResponse.json({ hostname, verified: Boolean(data.verified) });
}
