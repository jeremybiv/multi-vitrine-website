// Test de bout en bout avec registre, Claude, API et Sheet simulés. Usage : npm run boucle:test
import test from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import vm from "node:vm";
import { execFile } from "node:child_process";
import { mkdtempSync, writeFileSync, readFileSync, chmodSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const loop = fileURLToPath(new URL("..", import.meta.url));

// Exécute le vrai apps-script.gs sur un tableur en mémoire.
function fauxSheet() {
  const onglets = { Pipeline: [["siren"]], Journal: [] };
  const onglet = (g) => ({
    appendRow: (l) => g.push(l),
    getLastRow: () => g.length,
    getDataRange: () => ({ getValues: () => g.map((l) => Array.from({ length: 19 }, (_, i) => l[i] ?? "")) }),
    getRange: (r, c, _n, w = 1) => ({
      setValue: (x) => { (g[r - 1] ??= [])[c - 1] = x; },
      clearContent: () => { for (let i = 0; i < w; i++) g[r - 1][c - 1 + i] = ""; },
    }),
  });
  const ctx = {
    LockService: { getScriptLock: () => ({ waitLock() {}, releaseLock() {} }) },
    PropertiesService: { getScriptProperties: () => ({ getProperty: () => "s3cret" }) },
    SpreadsheetApp: { getActiveSpreadsheet: () => ({ getSheetByName: (n) => onglet(onglets[n]) }) },
    ContentService: { createTextOutput: (t) => ({ setMimeType: () => t }), MimeType: {} },
  };
  vm.createContext(ctx);
  vm.runInContext(readFileSync(join(loop, "apps-script.gs"), "utf8"), ctx);
  return { onglets, post: (b) => ctx.doPost({ postData: { contents: b } }) };
}

test("boucle complète : échec puis correction, validation, brouillon, non", async () => {
  const sheet = fauxSheet(), publications = [];
  const ent = (siren, nom) => ({ siren, nom_raison_sociale: nom, etat_administratif: "A", statut_diffusion: "O", nature_juridique: "5499", tranche_effectif_salarie: "11", date_creation: "1990-01-01", siege: { code_postal: "74300", libelle_commune: "CLUSES", adresse: "RUE DE TEST 74300 CLUSES", activite_principale: "25.62A" } });
  const srv = http.createServer((req, res) => {
    let b = "";
    req.on("data", (d) => (b += d));
    req.on("end", () => {
      if (req.url.startsWith("/registre")) return res.end(JSON.stringify({ total_pages: 1, results: [ent("111111111", "ALPHA TEST"), ent("222222222", "=BETA TEST"), { ...ent("333333333", "REFUS"), opposition_diffusion_commerciale: true }] }));
      if (req.url === "/sheet") return res.end(sheet.post(b));
      if (req.url === "/api/admin/sites") { publications.push(JSON.parse(b)); return res.end("{}"); }
      res.statusCode = 404; res.end();
    });
  });
  await new Promise((r) => srv.listen(0, r));
  const url = `http://127.0.0.1:${srv.address().port}`;
  const d = mkdtempSync(join(tmpdir(), "t-"));
  const faux = join(d, "claude.mjs");
  writeFileSync(faux, `#!/usr/bin/env node
let p="";process.stdin.on("data",d=>p+=d).on("end",()=>{let r;
if(p.startsWith("Tu prépares"))r={etatSite:"absent",activite:"decolletage",produits:["axes"],telephone:"04 50 00 00 00",telephoneSource:null,photos:[],faits:[]};
else if(p.startsWith("À partir"))r={ton:"sobre",arguments:[],variante:"crepuscule",accrocheMail:"Je n'ai pas trouvé de site à votre nom."};
else if(p.startsWith("Tu es relecteur"))r={note:8,inexactitudes:[]};
else{const ok=p.includes("version précédente");r={nom:"Test",metier:"Décolletage",ville:"Cluses",accroche:ok?"Des pièces tournées dans la vallée.":"Le leader des pièces tournées.",description:"Atelier de décolletage installé à Cluses, au service des industriels.",services:[{titre:"Axes",texte:"Axes tournés."},{titre:"Séries",texte:"Petites séries."},{titre:"Reprise",texte:"Opérations de reprise."}],immersif:{titre:"La pièce juste. Dans la vallée.",chapo:"Un atelier de décolletage à Cluses, proche de vos équipes.",histoire:[1,2,3].map(i=>({titre:"Étape "+"abc"[i-1],texte:"Texte."}))}}}
console.log(JSON.stringify({result:JSON.stringify(r)}))})`);
  chmodSync(faux, 0o755);
  const cfg = join(d, "config.json");
  writeFileSync(cfg, JSON.stringify({ ...JSON.parse(readFileSync(join(loop, "config.json"))), recherches: ["x"] }));
  const env = { ...process.env, LOOP_DATA: join(d, "data"), LOOP_CONFIG: cfg, CLAUDE_BIN: faux, REGISTRE_URL: `${url}/registre`, APP_URL: url, ADMIN_API_KEY: "k".repeat(30), PREVIEW_SECRET: "p", SHEET_WEBHOOK_URL: `${url}/sheet`, SHEET_SECRET: "s3cret" };
  const lancer = (c) => new Promise((ok, ko) => execFile(process.execPath, ["--experimental-strip-types", join(loop, "run.mjs"), c], { env }, (e, out, err) => (e ? ko(new Error(err)) : ok(out + err))));
  try {
    await lancer("jour");
    const g = sheet.onglets.Pipeline;
    assert.equal(g.length, 3, "l'entreprise opposée à la prospection est exclue");
    const [a, b] = ["111111111", "222222222"].map((s) => g.find((l) => l[0] === s));
    assert.equal(a[8], "à valider");
    assert.equal(a[9], 2, "premier essai refusé, second accepté");
    assert.match(a[12], /\/preview\/alpha-test-1111\?k=[0-9a-f]{24}$/);
    assert.equal(b[1], "'=BETA TEST", "pas d'injection de formule");
    assert.ok(publications.every((p) => p.status === "draft" && !p.content.telephone));

    a[13] = "oui"; b[13] = "non";
    await lancer("decisions");
    assert.equal(a[8], "brouillon prêt");
    assert.match(a[17], /stop/);
    assert.equal(b[8], "mis de côté");
    assert.deepEqual(publications.slice(-2).map((p) => p.status).sort(), ["archived", "demo"]);
    assert.match(sheet.post(JSON.stringify({ secret: "faux", action: "list" })), /secret invalide/);
    const n = publications.length;
    await lancer("decisions");
    assert.equal(publications.length, n, "relancer ne refait rien");
  } finally {
    srv.close();
  }
});
