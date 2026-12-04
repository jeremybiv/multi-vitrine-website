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
  const ent = (siren) => ({ siren, etat_administratif: "A", statut_diffusion: "O", nature_juridique: "5499", tranche_effectif_salarie: "11", date_creation: "1990-01-01", siege: { code_postal: "01170", libelle_commune: "GEX", adresse: "RUE DE TEST 01170 GEX", activite_principale: "43.32A" } });
  const registre = { 111111111: ent("111111111"), 222222222: ent("222222222"), 333333333: { ...ent("333333333"), opposition_diffusion_commerciale: true }, 555555555: { ...ent("555555555"), nature_juridique: "1000" } };
  let immersif = true;
  const srv = http.createServer((req, res) => {
    let b = "";
    req.on("data", (d) => (b += d));
    req.on("end", () => {
      if (req.url.startsWith("/registre")) return res.end(JSON.stringify({ results: [registre[new URL(req.url, "http://x").searchParams.get("q")]].filter(Boolean) }));
      if (req.url.startsWith("/preview/")) return res.end(immersif ? '<div data-fond-immersif="decor">' : "<div>");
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
if(p.startsWith("Tu prépares"))r={etatSite:"absent",activite:"menuiserie",produits:["axes"],telephone:"04 50 00 00 00",telephoneSource:null,photos:[],faits:[]};
else if(p.startsWith("À partir"))r={ton:"sobre",arguments:[],variante:"crepuscule",accrocheMail:"Je n'ai pas trouvé de site à votre nom."};
else if(p.startsWith("Tu es relecteur"))r={note:8,inexactitudes:[]};
else{const ok=p.includes("version précédente");r={nom:"Test",metier:"Menuisier",ville:"Gex",accroche:ok?"Des pièces tournées dans la vallée.":"Le leader des pièces tournées.",description:"Atelier de menuiserie installé à Gex, au service des particuliers.",services:[{titre:"Axes",texte:"Axes tournés."},{titre:"Séries",texte:"Petites séries."},{titre:"Reprise",texte:"Opérations de reprise."}],immersif:{variante:"cadre",titre:"La pièce juste. Dans la vallée.",chapo:"Un atelier de menuiserie à Gex, proche de vos projets.",histoire:[1,2,3].map(i=>({titre:"Étape "+"abc"[i-1],texte:"Texte."}))}}}
console.log(JSON.stringify({result:JSON.stringify(r)}))})`);
  chmodSync(faux, 0o755);
  const cfg = join(d, "config.json");
  writeFileSync(cfg, JSON.stringify(JSON.parse(readFileSync(join(loop, "config.json")))));
  const liste = join(d, "artisans.json");
  const a_ = (siren, nom, metier = "menuisier", extra = {}) => ({ siren, nom, metier, ville: "GEX", code_postal: "1170", matched_google: nom, ...extra });
  writeFileSync(liste, JSON.stringify([a_("111111111", "ALPHA TEST", "Menuisier", { email: "a@a.fr" }), a_("222222222", "=BETA TEST"), a_("333333333", "REFUS"), a_("555555555", "EI"), a_("444444444", "AVOCAT", "avocat"), a_("666666666", "SANS PRESENCE", "menuisier", { matched_google: "" })]));
  const env = { ...process.env, ARTISANS_JSON: liste, LOOP_DATA: join(d, "data"), LOOP_CONFIG: cfg, CLAUDE_BIN: faux, REGISTRE_URL: `${url}/registre`, APP_URL: url, ADMIN_API_KEY: "k".repeat(30), PREVIEW_SECRET: "p", SHEET_WEBHOOK_URL: `${url}/sheet`, SHEET_SECRET: "s3cret" };
  const lancer = (c) => new Promise((ok, ko) => execFile(process.execPath, ["--experimental-strip-types", join(loop, "run.mjs"), c], { env }, (e, out, err) => (e ? ko(new Error(err)) : ok(out + err))));
  try {
    await lancer("jour");
    const g = sheet.onglets.Pipeline;
    assert.equal(g.length, 5, "en-tête + 4 artisans, le non-artisan est ignoré");
    for (const s of ["333333333", "555555555"]) assert.equal(g.find((l) => l[0] === s)[8], "écarté");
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
    immersif = false;
    const { publier } = await import("../lib/sorties.mjs");
    Object.assign(process.env, { APP_URL: url, ADMIN_API_KEY: "k" });
    await assert.rejects(publier("x", "draft", {}), /Fond immersif absent/);
  } finally {
    srv.close();
  }
});

test("photos : les miniatures sont refusées", async () => {
  const { dimensions, assezGrande } = await import("../lib/images.mjs");
  const png = (l, h) => { const b = Buffer.alloc(32); b.writeUInt32BE(0x89504e47, 0); b.writeUInt32BE(l, 16); b.writeUInt32BE(h, 20); return b; };
  assert.equal(assezGrande(dimensions(png(75, 75))), false);
  assert.equal(assezGrande(dimensions(png(772, 1024))), true);
  const jpeg = Buffer.from([0xff, 0xd8, 0xff, 0xc0, 0, 17, 8, 3, 0x2a, 7, 0x80, 3, 0, 0, 0]);
  assert.deepEqual(dimensions(jpeg), { largeur: 1920, hauteur: 810 });
});

test("import CSV : encodage réparé, métiers non artisanaux écartés, doublons fusionnés", async () => {
  const { lireCsv } = await import("../importer.mjs");
  const { nettoyer } = await import("../lib/artisans.mjs");
  const r = nettoyer(lireCsv('nom,siren,metier,code_postal,email\n"A, SA",123456789,MaÃ§on,1630,\nA,123456789,Maçon,1630,x@y.fr\nB,987654321,Notaire,1170,'));
  assert.deepEqual(r.map((a) => [a.metier, a.code_postal, a.email]), [["Maçon", "01630", "x@y.fr"]]);
});

test("film : déclaré dans le dossier, et signalé s'il est généré par IA", async () => {
  const { controlerFilm } = await import("../lib/etapes.mjs");
  const film = { url: "https://x.test/a.mp4", image: "https://x.test/a.jpg", origine: "ia" };
  const immersif = { film: film.url, filmImage: film.image, filmMention: "Vidéo d'illustration générée par IA" };
  assert.deepEqual(controlerFilm(immersif, film), []);
  assert.deepEqual(controlerFilm({}, undefined), []);
  assert.equal(controlerFilm(immersif, undefined).length, 1);
  assert.equal(controlerFilm({ ...immersif, filmMention: "" }, film).length, 1);
});
