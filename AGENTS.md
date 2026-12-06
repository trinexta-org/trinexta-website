<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Règles pour agents IA — trinexta-website

## Stack

- Next.js 16 (App Router, TypeScript strict, Tailwind v4)
- Sanity (CMS headless) — project ID `93ztl6y7`, dataset `production`
- PostgreSQL 17 + Prisma 7 (adapter pg, client généré dans `src/generated/prisma/`)
- PM2 + Nginx sur VPS OVH

## Specs et documentation projet

Les specs sont dans NotebookLM — utiliser le MCP `notebooklm` (outil `notebook_query`) au lieu de lire les fichiers `docs/`. Notebook ID : `f330bebc-87d4-46ab-a49b-26b484e0f448`.

## Avant d'écrire du code

1. Lire `node_modules/next/dist/docs/` pour toute question Next.js
2. Lire `prisma/schema.prisma` avant tout accès DB
3. Lire `studio/schemaTypes/` avant tout accès Sanity
4. Vérifier `src/lib/db/index.ts` pour l'instance Prisma (ne pas en créer une autre)
5. Lire `DESIGN_SYSTEM.md` avant tout travail sur une page ou un composant front
6. Lire `TONE.md` avant d'écrire ou réécrire du contenu textuel (copies, titres, descriptions)
7. Consulter `src/data/` avant de définir des données statiques dans un composant ou une route

## Conventions

- Commits en français : `type: description courte` (`feat`, `fix`, `chore`, `docs`, `refactor`)
- Branches : `feat/...`, `fix/...`, `chore/...` depuis `dev`
- Jamais de push direct sur `staging` ou `main`
- Tout changement de `schema.prisma` doit avoir une migration : `npx prisma migrate dev --name nom`

## Structure

```
src/
  app/          # routes Next.js App Router
  data/         # données statiques — source de vérité (voir ci-dessous)
  lib/
    db/         # client Prisma (index.ts) — ne pas dupliquer
generated/
  prisma/       # client généré — ne pas éditer manuellement
studio/
  schemaTypes/  # schémas Sanity — source de vérité contenu
prisma/
  schema.prisma # source de vérité DB
```

### Couche `src/data/`

Les données statiques (listes, configs, contenus de pages) vivent dans `src/data/`, jamais inline dans les composants ou les routes.

| Fichier/dossier | Contenu |
|---|---|
| `categories.ts` | Catégories blog — importé par `sanity.ts`, `BlogList`, et le schéma Sanity |
| `services/{slug}.ts` | Données de chaque page service — importé via `services/index.ts` (`getServiceData`) |

**Règle** : si une donnée est référencée à plus d'un endroit, elle appartient à `src/data/`. Un composant ne doit jamais être la source de vérité d'une donnée partagée.

## Variables d'environnement

Toujours vérifier `.env.example` pour la liste complète. Ne jamais committer `.env.local`.

## Statut projet

- Le site n'est pas encore live publiquement.
- En revue PR ou en arbitrage qualité, ne pas classer en bloquant les précautions uniquement liées au trafic réel ou à l'exploitation production future si elles n'impactent pas le fonctionnement actuel.
- Restent bloquants : bug fonctionnel avéré, build/typecheck cassé, schéma/migration cassante dans le contexte connu, fuite de secret, vulnérabilité évidente, régression UX/API déjà présente dans le périmètre livré.

## Style de réponse

- Être extrêmement concis — sacrifier la grammaire si nécessaire
- Pas de résumés en fin de réponse
- Pas de longs blocs introductifs ou explicatifs inutiles

## Revue de code

`npm run check:review-rules` tranche mécaniquement les interdictions ci-dessous et les
conventions git. **Une règle décidable par une machine vit dans
`scripts/check-review-rules.mjs`, jamais dans une checklist de revue** : un modèle de
revue produit du bruit là où un regex donne une réponse certaine. Ajouter une
interdiction ici = ajouter la règle correspondante dans le script, ou dire explicitement
pourquoi elle demande du jugement.

Deux niveaux : bloquant pour ce qui se corrige en éditant un fichier, indicatif pour les
conventions git, qui ne se corrigent qu'en réécrivant l'historique.

Le protocole de revue (deux passes, budget, porte de falsifiabilité) est dans
`.claude/skills/review-pr-trinexta/SKILL.md`, et la revue automatique de CI l'applique
via `.github/scripts/ai-review.py`.

## Dossier de conformité

`docs/CONFORMITE.md` décrit l'état réel du site (traitements, traceurs, sous-traitants, protections des routes, tests et écarts), selon l'ADR 0002 de `trinexta-fondations`. Toute PR qui ajoute ou modifie un formulaire, une route API, un script tiers, un traceur, un sous-traitant ou un texte juridique le met à jour dans la même PR.

## Interdictions

- Ne pas modifier `src/generated/prisma/` manuellement
- Ne pas créer de second client Prisma
- Ne pas utiliser `next/legacy/image` (déprécié)
- Ne pas écrire `"use client"` par défaut — préférer les Server Components
- Ne pas hardcoder de couleurs HEX dans les classes Tailwind — utiliser les tokens (`text-primary`, `bg-secondary`...)
- Ne pas créer de layout manuel (`px-4 max-w-7xl mx-auto`) — utiliser `<Section>` et `<Container>`
- Ne pas définir de données statiques partagées dans un composant — les mettre dans `src/data/`
