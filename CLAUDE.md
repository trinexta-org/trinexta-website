@AGENTS.md

# Contexte projet — trinexta-website

Refonte from scratch du site trinexta.fr. Abandon de WordPress vers Next.js 16 + Sanity + PostgreSQL. Hébergé sur VPS OVH, géré via PM2 + Nginx. Public cible : PME en Île-de-France cherchant un prestataire IT/infogérance.

## Objectifs métier

1. Crédibilité (logos partenaires, témoignages réels, labels officiels)
2. Conversion visiteur → prospect (CTA clairs, formulaire de contact)
3. SEO local (infogérance Évry, prestataire informatique Essonne)
4. Maintenance autonome par l'équipe non-technique via Sanity Studio

## Workflow de déploiement

```
dev (local) → staging (staging.trinexta.fr) → main (trinexta.fr)
```

Chaque transition se fait via pull request. Deux workflows de deploy :

- `.github/workflows/deploy.yml` → staging, sur push `dev` **et** `staging`. Un merge dans `dev` déploie donc déjà sur staging.trinexta.fr.
- `.github/workflows/deploy-prod.yml` → production, sur push `main`.

## Commandes utiles

```bash
npm run dev          # Next.js sur http://localhost:3000
cd studio && npm run dev   # Sanity Studio sur http://localhost:3333
npx prisma migrate dev --name nom   # créer une migration
npx prisma studio    # UI base de données locale
```

## Points d'attention

- PostgreSQL doit tourner localement avant `npm run dev` (sinon Prisma crashe)
- Node.js 26.15.1 requis (`.nvmrc`) ; VPS encore sur v20 jusqu'à la bascule (trinexta-fondations#47)
- Ne pas committer `.env.local` — les valeurs sont dans `.env.example`
- Accès Sanity Studio : demander au tech lead (hyosua) si pas d'accès au projet `93ztl6y7`
