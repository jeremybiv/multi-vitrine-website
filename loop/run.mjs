// Boucle de prospection. Usage : node --experimental-strip-types --env-file=loop/.env loop/run.mjs <jour|decisions|liste [--json]|controler dossier.json>
import { readFileSync } from "node:fs";
import { config, ecrire, lire, enParallele, slugifier } from "./lib/util.mjs";
import { lister, verifierRegistre } from "./lib/prospects.mjs";
import { rechercher, scoreFinal, briefer, construireEtValider, controler } from "./lib/etapes.mjs";
import { publier, ecrireLigne, lireLignes, journal, effacerDecision, brouillon } from "./lib/sorties.mjs";

const etat = lire("etat.json", {});
const noter = (siren, v) => { etat[siren] = { ...etat[siren], ...v }; ecrire("etat.json", etat); };
const base = (p) => ({ siren: p.siren, entreprise: p.nom, activite: [p.metier, p.naf].filter(Boolean).join(" · "), commune: p.commune || p.ville, effectif: p.effectif || "" });

async function fabriquer(p, r, brief, remarques = []) {
  const v = await construireEtValider(p, r, brief, remarques);
  const slug = slugifier(p.nom, p.siren);
  const ancien = lire(`dossiers/${slug}.json`, {});
  ecrire(`dossiers/${slug}.json`, { p, r, brief, revue: v, publie: ancien.publie });
  const commun = { essais: v.essai, note: v.note, remarques: v.problemes.join(" | ") };
  if (!v.ok) {
    noter(p.siren, { statut: "à corriger", slug });
    return ecrireLigne({ siren: p.siren, ...commun, statut: "à corriger", apercu: "" });
  }
  const apercu = await publier(slug, "draft", v.contenu);
  ecrire(`dossiers/${slug}.json`, { p, r, brief, revue: v, publie: v.contenu });
  await ecrireLigne({ siren: p.siren, ...commun, statut: "à valider", apercu });
  noter(p.siren, { statut: "à valider", slug, apercu });
}

async function traiter(a) {
  let p = a;
  try {
    const v = await verifierRegistre(a);
    if (v.exclu) {
      noter(a.siren, { statut: "écarté" });
      await ecrireLigne({ ...base(a), score: a.score, statut: "écarté", remarques: v.exclu });
      return console.log(`EXCLU ${a.nom} : ${v.exclu}`);
    }
    p = v.prospect;
    await ecrireLigne({ ...base(p), score: p.score, statut: "recherche" });
    const r = await rechercher(p);
    const score = scoreFinal(p, r);
    await ecrireLigne({ siren: p.siren, site: r.siteActuel || "", etatSite: r.etatSite, score });
    if (r.etatSite === "bon") {
      noter(p.siren, { statut: "écarté" });
      return ecrireLigne({ siren: p.siren, statut: "écarté", remarques: "Site actuel déjà bon" });
    }
    await fabriquer(p, r, await briefer(p, r));
    console.log(`OK    ${p.nom} : ${etat[p.siren].statut}`);
  } catch (e) {
    noter(p.siren, { statut: "erreur" }); // repris au prochain lancement
    console.error(`ECHEC ${p.nom} : ${e.message}`);
    await journal("erreur", p.siren, e.message).catch(() => {});
    await ecrireLigne({ siren: p.siren, statut: "erreur", remarques: e.message }).catch(() => {});
  }
}

async function jour() {
  const tous = lister();
  // Un SIREN déjà présent dans le Sheet (sauf "à construire" ou "erreur") n'est pas repris.
  const suivis = new Map((await lireLignes()).map((l) => [String(l.siren), String(l.statut)]));
  const libre = (s) => !s || s === "erreur" || s === "à construire";
  const file = tous.filter((p) => libre(etat[p.siren]?.statut) && libre(suivis.get(p.siren)));
  // Les exclus du registre ne consomment pas le quota du jour.
  let faits = 0, i = 0;
  while (faits < config.parJour && i < file.length) {
    const lot = file.slice(i, i + (config.parJour - faits));
    i += lot.length;
    await enParallele(lot, config.enParallele, traiter);
    faits += lot.filter((p) => etat[p.siren]?.statut !== "écarté").length;
  }
  console.log(`${tous.length} artisans, ${i} examinés, ${faits} traités aujourd'hui`);
}

async function decisions() {
  for (const l of await lireLignes()) {
    const siren = String(l.siren), s = etat[siren];
    const d = String(l.decision || "").trim().toLowerCase();
    if (!s?.slug || !d || !["à valider", "à corriger"].includes(s.statut)) continue;
    try {
      const { p, r, brief, revue } = lire(`dossiers/${s.slug}.json`);
      if (d === "oui" && s.statut === "à valider") {
        const lien = await publier(s.slug, "demo", revue.contenu);
        const m = brouillon(p, r, brief, lien);
        await ecrireLigne({ siren, statut: "brouillon prêt", apercu: lien, objet: m.objet, brouillon: m.corps, contact: r.email || r.telephone || (p.email || p.telephone ? `${p.email || p.telephone} (liste, à vérifier)` : "courrier") });
        noter(siren, { statut: "brouillon prêt" });
      } else if (d === "non") {
        const commentaire = String(l.commentaire || "").trim();
        if (commentaire) {
          // "non" avec commentaire = à corriger : on reconstruit avec la remarque.
          await effacerDecision(siren);
          await fabriquer(p, r, brief, [commentaire]);
        } else {
          if (s.apercu) await publier(s.slug, "archived", lire(`dossiers/${s.slug}.json`).publie);
          await ecrireLigne({ siren, statut: "mis de côté", apercu: "" });
          noter(siren, { statut: "mis de côté" });
        }
      }
      console.log(`OK    ${p.nom} : ${etat[siren].statut}`);
    } catch (e) {
      console.error(`ECHEC ${siren} : ${e.message}`);
      await journal("erreur", siren, e.message).catch(() => {});
    }
  }
}

const commande = process.argv[2];
const requis = ["liste", "controler"].includes(commande) ? [] : ["APP_URL", "ADMIN_API_KEY", "SHEET_WEBHOOK_URL", "SHEET_SECRET"];
const manquants = requis.filter((k) => !process.env[k]);
if (manquants.length) { console.error(`Variables manquantes : ${manquants.join(", ")} (voir loop/.env.example)`); process.exit(1); }
if (commande === "jour") await jour();
else if (commande === "decisions") await decisions();
else if (commande === "liste") {
  const l = lister();
  if (process.argv.includes("--json")) console.log(JSON.stringify(l, null, 2));
  else console.table(l.slice(0, 25).map(({ siren, nom, metier, ville, score }) => ({ siren, nom, metier, ville, score })));
} else if (commande === "controler") {
  // Contrôle déterministe d'un dossier { p, r, contenu } : utilisé par l'agent dans Claude.
  const { p, r, contenu } = JSON.parse(readFileSync(process.argv[3], "utf8"));
  const d = controler(contenu, p, r);
  console.log(JSON.stringify({ ok: !d.problemes.length, problemes: d.problemes }));
  process.exitCode = d.problemes.length ? 1 : 0;
} else { console.error("Commande : jour | decisions | liste | controler"); process.exit(1); }
