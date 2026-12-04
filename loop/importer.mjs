// CSV d'artisans -> loop/sources/artisans.json. Usage : npm run boucle:importer -- chemin/artisans.csv
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { reparer, nettoyer } from "./lib/artisans.mjs";

export function lireCsv(texte) {
  const lignes = [[]];
  let champ = "", cite = false;
  const t = texte.replace(/^﻿/, "").replace(/\r\n?/g, "\n");
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (cite) { if (c === '"') { if (t[i + 1] === '"') { champ += '"'; i++; } else cite = false; } else champ += c; }
    else if (c === '"') cite = true;
    else if (c === ",") { lignes.at(-1).push(champ); champ = ""; }
    else if (c === "\n") { lignes.at(-1).push(champ); champ = ""; lignes.push([]); }
    else champ += c;
  }
  lignes.at(-1).push(champ);
  const [entetes, ...reste] = lignes;
  return reste.filter((l) => l.some(Boolean)).map((l) => Object.fromEntries(entetes.map((k, i) => [k.trim(), reparer(l[i] ?? "").trim()])));
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [entree, sortie = join(dirname(fileURLToPath(import.meta.url)), "sources", "artisans.json")] = process.argv.slice(2);
  if (!entree) { console.error("Usage : npm run boucle:importer -- artisans.csv [sortie.json]"); process.exit(1); }
  const artisans = nettoyer(lireCsv(readFileSync(entree, "utf8")));
  mkdirSync(dirname(sortie), { recursive: true });
  writeFileSync(sortie, JSON.stringify(artisans, null, 2));
  console.log(`${artisans.length} artisans -> ${sortie}`);
}
