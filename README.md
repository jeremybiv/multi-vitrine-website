# Sites vitrine artisans

Plateforme multi-tenant : un seul déploiement Next.js sur Vercel sert tous les sites d'artisans.
Le nom de domaine appelé détermine le site (middleware), le contenu vient d'un JSON validé (Zod) stocké dans Neon.

## Démarrage
1. `cp .env.example .env.local` puis renseigner `DATABASE_URL` (Neon) et `ROOT_DOMAIN`.
2. Exécuter `db/schema.sql` dans la console SQL Neon.
3. `npm install && npm run dev`.

## Domaines
- Démos : wildcard `*.ROOT_DOMAIN` vers Vercel (aucun DNS par prospect, pages en noindex).
- Clients : domaine ajouté au projet via l'API Vercel après paiement, puis CNAME chez le client.

## Aperçu et API admin
- Aperçu par slug (noindex, sans domaine) : `/preview/<slug>`, par exemple `/preview/demo-plomberie`.
- `POST /api/admin/sites` (Bearer `ADMIN_API_KEY`) : crée ou met à jour un site `{ slug, status, content }`, le contenu est validé par `lib/content-schema.ts`.
- `POST /api/admin/domains` : rattache un domaine client au projet Vercel et renvoie le CNAME à poser ; `GET ?hostname=` met à jour la vérification.
- `POST /api/lead` : formulaire de contact des sites (anti-spam par champ piège), écrit dans la table `leads`.

## Structure
- `middleware.ts` : réécriture hostname vers `/sites/[host]`
- `app/sites/[host]/page.tsx` : rendu du site
- `lib/content-schema.ts` : contrat du JSON généré par Claude
- `components/SiteView.tsx` : template immersif (3 variantes), piloté par le JSON
- `components/althea/` : gabarit `modele: "althea"`, copie de la maquette Lovable (textes via `vitrine`, `services[].detail/points`, photos : hero puis une par prestation). Exemple fictif : `/modeles/althea`
  `immersif.variante: "cinema"` y ajoute une séquence cinématique par produit (AltheaCine) et des animations au scroll (AltheaMotion).
- `lib/db.ts` : accès Neon
- `db/schema.sql` : tables prospects, sites, domains, leads

## Boucle de prospection
Voir [loop/README.md](loop/README.md).
