import { mkdirSync, readFileSync, writeFileSync, existsSync, renameSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { lookup } from "node:dns/promises";
import { isIP } from "node:net";

export const RACINE = join(dirname(fileURLToPath(import.meta.url)), "..");
export const DATA = process.env.LOOP_DATA || join(RACINE, "data");
export const config = JSON.parse(readFileSync(process.env.LOOP_CONFIG || join(RACINE, "config.json"), "utf8"));

export const lire = (f, defaut) => (existsSync(join(DATA, f)) ? JSON.parse(readFileSync(join(DATA, f), "utf8")) : defaut);
export function ecrire(f, v) {
  const p = join(DATA, f);
  mkdirSync(dirname(p), { recursive: true });
  writeFileSync(p + ".tmp", JSON.stringify(v, null, 2));
  renameSync(p + ".tmp", p);
}

export const sansAccents = (s) => String(s ?? "").normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
export const slugifier = (nom, siren) =>
  `${sansAccents(nom).replace(/\(.*?\)/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 48).replace(/-+$/, "")}-${String(siren).slice(-4)}`.replace(/^-/, "");

const PRIVEE = /^(0\.|10\.|127\.|169\.254\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|100\.(6[4-9]|[7-9]\d|1[01]\d|12[0-7])\.|::1?$|f[cd]|fe80|::ffff:)/i;

// Lecture d'une page publique citée par l'agent de recherche : https uniquement, jamais le réseau local.
export async function lirePage(url, sauts = 3) {
  try {
    const u = new URL(url);
    if (u.protocol !== "https:" || isIP(u.hostname.replace(/[[\]]/g, ""))) return null;
    const adresses = await lookup(u.hostname, { all: true });
    if (adresses.some((a) => PRIVEE.test(a.address))) return null;
    const r = await fetch(u, { redirect: "manual", signal: AbortSignal.timeout(15000) });
    if (r.status >= 300 && r.status < 400 && sauts > 0) return lirePage(new URL(r.headers.get("location"), u).href, sauts - 1);
    return r.ok ? (await r.text()).slice(0, 600_000) : null;
  } catch {
    return null;
  }
}

export async function enParallele(items, n, f) {
  const out = new Array(items.length);
  let i = 0;
  await Promise.all(Array.from({ length: Math.min(n, items.length) }, async () => {
    while (i < items.length) {
      const k = i++;
      out[k] = await f(items[k]);
    }
  }));
  return out;
}
