# Boucle de prospection

```
artisans.json → score → 5 à 10 / jour → contrôle registre → dossier vérifié → brief → contenu JSON → relecture ─┐
                                                              ▲────────── échec ─────────┘ (3 essais max)
→ aperçu privé → ta décision dans le Google Sheet → oui : brouillon de mail · non : mis de côté · non + commentaire : reconstruit
```

Claude ne produit que du JSON validé par `lib/content-schema.ts` ; le rendu reste le template du dépôt. **Rien n'est envoyé automatiquement.**

## Agent
`claude --agent boucle-artisans` puis « lance une itération ». Définition : `.claude/agents/boucle-artisans.md`, relecteur : `.claude/agents/design-reviewer.md`.

## Liste des artisans
`loop/sources/artisans.json` (format : `artisans.exemple.json`), non commité car le dépôt est public.
Depuis un CSV : `npm run boucle:importer -- artisans.csv`.
Seuls les métiers artisanaux reconnus passent ; filtre possible via `metiers` dans la config.

## Installation (une fois)
1. Node 22.9 ou plus, Claude Code connecté (`claude`), `npm install`.
2. Google Sheet de suivi : Extensions > Apps Script, coller `loop/apps-script.gs`. Paramètres du projet > Propriétés du script : `SECRET` = une longue chaîne aléatoire. Déployer > Application Web, exécuter en tant que « Moi », accès « Tout le monde ». Copier l'URL `/exec`.
3. `cp loop/.env.example loop/.env` et remplir.
4. Vercel : `ADMIN_API_KEY` et `PREVIEW_SECRET` (mêmes valeurs que `loop/.env`), puis redéployer.

## Chaque jour
```
npm run boucle:liste       # voir le classement, sans rien écrire
npm run boucle:jour        # recherche, construit, contrôle, publie les aperçus
# dans le Sheet : colonne N « décision » = oui / non (+ commentaire en O pour faire corriger)
npm run boucle:decisions   # applique tes réponses
```
Réglages dans `loop/config.json`. Dossiers et état local dans `loop/data/` (non commité).

## Garde-fous
- Exclus après contrôle au registre : entreprises fermées, non diffusibles, opposées à la prospection, et entreprises individuelles (`inclureEntreprisesIndividuelles: true` pour les inclure).
- Fond immersif obligatoire en page d'accueil : contrôlé sur le contenu et sur l'aperçu servi.
- Téléphone et email gardés seulement s'ils figurent dans la page citée.
- Le relecteur refuse chiffres sans source, labels ou superlatifs inventés, photos hors dossier.
- Aperçus en brouillon, noindex, bandeau « Démo non officielle ».
- Les photos reprises du site d'un prospect servent à la maquette privée : obtenir son accord avant toute mise en ligne.

## Modèles visuels
`/modeles/panorama`, `/modeles/cadre`, `/modeles/crepuscule` (entreprises fictives). Un film de fond s'ajoute via `immersif.film` (MP4 https).

## Variante cinéma (défaut de la boucle)
`immersif.variante = "cinema"` : scène fixe, caméra liée au scroll, 5 chapitres, décor dessiné sans photo du dossier. Les règles UI viennent de la skill `cinematic-scroll-story` du dépôt privé open-expert-packs : `npm run boucle:pack` (commit figé dans `config.json`, copie locale dans `loop/data/`, non commitée).
Non repris : séquence d'images sur canvas (pas de rushes), génération IA payante, mesures Lighthouse et test sur téléphone réel.
