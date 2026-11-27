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

## Structure
- `middleware.ts` : réécriture hostname vers `/sites/[host]`
- `app/sites/[host]/page.tsx` : rendu du site
- `lib/content-schema.ts` : contrat du JSON généré par Claude
- `lib/db.ts` : accès Neon
- `db/schema.sql` : tables prospects, sites, domains, leads
