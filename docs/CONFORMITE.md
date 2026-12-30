# Dossier de conformité : trinexta.fr

> Dossier tenu selon l'ADR 0002 de `trinexta-org/trinexta-fondations` (modèle : `docs/conformite/MODELE.md`). Il décrit l'état réel du site, preuves à l'appui. Toute PR qui ajoute ou modifie un formulaire, une route API, un script tiers, un traceur, un sous-traitant ou un texte juridique met ce dossier à jour. Aucun secret ni donnée client ici ; ce qui n'a pas été vérifié est écrit « non vérifié ».

- Dernière revue complète : 25/10/2026 (audit en 5 axes, puis PR #355, #356, #357, #359)
- Prochaine revue au plus tard : 25/01/2027
- Version du socle `@trinexta/core` : avant socle (protections dans `src/lib/security/`)

## 1. Identité

| Élément | Valeur |
|---|---|
| Domaine de production | https://trinexta.fr (branche `main`) |
| Préproduction | https://staging.trinexta.fr (branche `dev`, `noindex`) |
| Dépôt Git | `trinexta-org/trinexta-website` |
| Éditeur du site | TRUSTECH IT SUPPORT, SASU, marque TRINEXTA, RCS Évry 942 020 082 |
| Directeur de la publication | Valoux Prince, Président |
| Hébergement | VPS OVH (France), Nginx + PM2 |
| Base de données | PostgreSQL 17 sur le VPS, via Prisma 7 |
| CMS | Sanity, projet `93ztl6y7`, dataset `production` (blog) |
| Responsable technique | Hyosua (relecture), Claude (rédaction des correctifs) |
| Contact données personnelles | contact@trinexta.fr |

## 2. Textes obligatoires

| Texte | URL | Fichier source | Dernière mise à jour | Conforme |
|---|---|---|---|---|
| Mentions légales | /mentions-legales | `src/data/mentions-legales.tsx` | 25/10/2026 (#356) | Oui : directeur de la publication nommé, « RCS Évry 942 020 082 », hébergeur, disponibilité en moyens raisonnables |
| Politique de confidentialité | /confidentialite | `src/data/confidentialite.tsx` | 25/10/2026 (#356, puis diagnostic sécurité : article 14) | Oui : tableau finalité / base / durée, sous-traitants nommés avec pays, transferts, mesure d'audience |
| Politique cookies | /cookies | `src/data/cookies.tsx` | 25/10/2026 (#356) | Oui : liste des traceurs réels, outils non utilisés retirés |
| CGV | /cgv | `src/data/cgv.tsx`, article 23 dans `src/data/cgv-consommateurs.ts` | 30/12/2026 | Oui pour les professionnels : pénalités taux BCE + 10 points, indemnité 40 €. Particuliers : article 23 (boutique en ligne : prix TTC, livraison sous 30 jours à défaut d'indication, transfert des risques, rétractation de 14 jours avec bouton en ligne, encadré D211-2 mot pour mot, réclamations et juridiction) ; médiateur non désigné, clause publiée dès qu'il l'est (relecture juriste à prévoir, écart E4) |
| Engagements de service, plan de réponse aux incidents, accord de traitement des données | /niveau-de-service, /plan-reponse-incidents-securite, /accord-traitement-donnees | `src/data/sla.tsx`, `plan-reponse-incidents.tsx`, `dpa.tsx` | 25/10/2026 (#356) | Oui : plus de tarif public, plus d'adresse support@, plus de « garantir » |

## 3. Registre des traitements

| Collecte | Données | Finalité | Base légale | Durée annoncée | Suppression réelle | Destinataires | Route et table |
|---|---|---|---|---|---|---|---|
| Formulaire de contact | Profil, besoin, prénom, nom, e-mail, téléphone, entreprise, SIRET, ville, taille du parc, message, créneau | Répondre à la demande, suivi dans le CRM | Mesures précontractuelles | 3 ans après le dernier contact | **Non appliquée** (E1) | Équipe TRINEXTA (e-mail Microsoft 365), LeadSynch par capture du widget | `POST /api/contact`, table `ContactForm` |
| Candidature TRINEXTA Partenaires (apporteurs d'affaires) | Prénom, nom, activité, entreprise, SIRET, ville, téléphone, e-mail, source (facultative) | Étudier la candidature, recontacter le candidat, préparer le contrat partenaire | Mesures précontractuelles | Rien n'est stocké sur le site ; boîte partenaire@ : 3 ans après le dernier contact | Sans objet sur le site (aucun stockage) | Équipe TRINEXTA (e-mail Microsoft 365) | `POST /api/partenaires`, e-mail vers partenaire@trinexta.fr |
| Newsletter (pied de page, blog, fenêtre du blog) | E-mail | Envoi de la newsletter | Consentement, double opt-in | Jusqu'à la désinscription | Désinscription par lien ; adresses désinscrites conservées sans durée (E2) | Microsoft 365 (envoi) | `POST /api/newsletter`, `POST /api/newsletter/confirm`, `GET /api/newsletter/unsubscribe`, `POST /api/webhooks/sanity` (annonce des articles), passage programmé toutes les 15 min en production pour les articles programmés (`src/lib/newsletter/planificateur.ts`), tables `Subscriber` et `NewsletterEnvoi` (slug et titre des articles annoncés, sans donnée personnelle) |
| Simulateur d'estimation (anonyme) | Réponses au questionnaire, description libre | Estimation, statistiques | Intérêt légitime | 12 mois puis suppression | Script `scripts/purge-estimates.mjs` existant, **planification non vérifiée** (E3) | Anthropic (analyse IA de la description) | `POST /api/estimation`, `/events`, `/analyze`, table `Estimate` |
| Demande de rappel après estimation | Prénom, nom, e-mail, téléphone, entreprise, consentement horodaté | Recontacter le prospect, envoyer l'estimation détaillée | Consentement (case à cocher) | 3 ans après le dernier contact | **Non appliquée** (E1) | Équipe TRINEXTA, Microsoft 365 | `POST /api/estimation/lead`, table `Estimate` |
| Diagnostic sécurité gratuit | Domaine analysé (peut identifier un entrepreneur individuel), résultat des 6 vérifications ; contenu des fichiers jamais lu (sauf quelques octets de `/.git/HEAD`) ni conservé | Afficher le résultat, permettre l'envoi du rapport | Mesures précontractuelles ; intérêt légitime pour la limite d'usage (IP hachée en mémoire, jamais stockée) | 12 mois puis suppression | Script `scripts/purge-estimates.mjs` étendu, **planification non vérifiée** (E3) | Aucun | `POST /api/diagnostic`, table `DiagnosticSecurite` |
| Rapport de diagnostic par e-mail | E-mail, date d'envoi, hash du jeton du bouton de rappel | Envoyer le rapport demandé | Mesures précontractuelles | E-mail effacé 30 jours après l'envoi sans demande de rappel | Même script (cron quotidien requis), **planification non vérifiée** (E3) | Microsoft 365 ; LeadSynch si le widget capture ce formulaire (non vérifié, E12) | `POST /api/diagnostic/rapport`, table `DiagnosticSecurite` |
| Demande de rappel après diagnostic | E-mail déjà connu, accord horodaté (`consentAt`) | Rappel par un technicien | Consentement, donné par le bouton POST de `/diagnostic-securite/rappel` (lien du rapport) ; aucune case à cocher | 3 ans après l'accord | Même script, **planification non vérifiée** (E3) | Équipe TRINEXTA (notification vers `CONTACT_TO_EMAIL`), Microsoft 365 | `POST /api/diagnostic/rappel`, table `DiagnosticSecurite` |
| Commande depuis la boutique (en attendant le tunnel de paiement, lot 4C) | Mêmes champs que le formulaire de contact ; besoin « Commander du matériel », message prérempli avec le produit choisi | Répondre à la demande d'achat | Mesures précontractuelles | 3 ans après le dernier contact | **Non appliquée** (E1) | Équipe TRINEXTA (e-mail Microsoft 365) | `POST /api/contact`, table `ContactForm` (même traitement que le formulaire de contact) |
| Widget LeadSynch (chat et capture des formulaires) | Messages du chat, champs des formulaires soumis | Gestion de la relation client | Mesures précontractuelles | 3 ans après le dernier contact | Gérée dans LeadSynch, non vérifiée | LeadSynch (Vercel, Render, base sur notre VPS OVH) | Script `leadsynch-api.onrender.com/.../chat.js` dans `src/app/layout.tsx` |

## 4. Traceurs

Source : `src/data/cookies.tsx` et `src/components/seo/CookieBanner.tsx` (tarteaucitron 1.17).

| Traceur | Émetteur | Finalité | Durée | Consentement requis | Chargé avant accord |
|---|---|---|---|---|---|
| `trinexta_cookie_consent` | TRINEXTA | Mémoriser le choix cookies | 6 mois | Non (exempté) | Oui, normal |
| Stockage de session du chat | LeadSynch | Garder la conversation ouverte | Fermeture de l'onglet | Non (fonctionnel) | Oui, normal |
| `trinexta_boutique_panier` (stockage local) | TRINEXTA | Panier de la boutique : slugs, codes de variante, quantités ; aucune donnée personnelle ni prix | 24 heures sans modification depuis le 03/12/2026 (effacé à la lecture), ou effacement du navigateur | Non (nécessaire au service demandé) | Oui, normal (écrit seulement au premier ajout) |
| `trinexta_boutique_prix_vus` (stockage local) | TRINEXTA | Prix TTC unitaires des produits du panier vus à la dernière visite, pour signaler une hausse ou une baisse ; aucune donnée personnelle | 24 heures, comme le panier | Non (nécessaire au service demandé) | Oui, normal (écrit à l'affichage du panier) |
| `trinexta_newsletter_seen` (stockage local) | TRINEXTA | Ne pas réafficher la fenêtre newsletter | Jusqu'à effacement | Non (fonctionnel) | Oui, normal |
| `_ga`, `_ga_*` | Google Analytics 4 | Mesure d'audience | 13 mois au plus | Oui | **Non** depuis #356 (Consent Mode de base) ; contrôle navigateur T11 à faire |

## 5. Sous-traitants et transferts

| Prestataire | Rôle | Données concernées | Pays | Garantie de transfert |
|---|---|---|---|---|
| OVH | Hébergement du site et des bases | Toutes | France | Sans objet |
| Microsoft (Microsoft 365) | Envoi des e-mails | Coordonnées, contenu des demandes | Union européenne (non vérifié) | Sans objet si UE |
| Sanity | Contenus et images du blog | Aucune donnée de visiteur | Norvège et États-Unis (non vérifié) | Non vérifiée |
| Google | Mesure d'audience (GA4), avec accord ; Google Ads et Google Tag Manager retirés le 29/11/2026 | Identifiants de navigation | Irlande et États-Unis | Data Privacy Framework |
| Anthropic | Analyse IA de la description du simulateur | Texte saisi | États-Unis | Clauses contractuelles types (à confirmer) |
| Vercel et Render | Hébergement de l'application LeadSynch | Messages du chat, formulaires capturés | États-Unis | Clauses contractuelles types des accords de traitement (à confirmer) |
| jsDelivr | Diffusion du script du bandeau cookies | Adresse IP | Réseau mondial | Non vérifiée ; auto-hébergement prévu (E5) |

## 6. Sécurité

### En-têtes HTTP

Déclarés dans `next.config.ts`. Vérifiés sur staging le 25/10/2026 avant #355 ; directives ajoutées par #355 vérifiées en local.

| En-tête | Valeur | Vérifié le |
|---|---|---|
| Content-Security-Policy | `default-src 'self'`, `base-uri 'self'`, `form-action 'self'`, `object-src 'none'`, domaines tiers commentés (Google, Sanity, LeadSynch, jsDelivr), `media-src 'self' cdn.sanity.io` pour les vidéos des articles (29/12/2026) ; `'unsafe-inline'` encore présent (E6) | 25/10/2026 |
| Strict-Transport-Security | `max-age=63072000; includeSubDomains` | 25/10/2026 |
| X-Frame-Options | `DENY` | 25/10/2026 |
| X-Content-Type-Options | `nosniff` | 25/10/2026 |
| Referrer-Policy | `strict-origin-when-cross-origin` | 25/10/2026 |
| Permissions-Policy | `camera=(), microphone=(), geolocation=()` | 25/10/2026 |
| X-Powered-By absent | `poweredByHeader: false` | 25/10/2026 (local) |

### Routes publiques

IP lue sur `X-Real-IP` puis la dernière entrée de `X-Forwarded-For` (`src/lib/estimation/rate-limit.ts`). Limites en mémoire, fenêtre de 10 minutes.

| Route | Envoie un e-mail | Limite par IP | Limite par e-mail | Piège à robots | JSON strict | Validation serveur |
|---|---|---|---|---|---|---|
| `POST /api/contact` | Oui (équipe + accusé au prospect) | 5 | 3 | Oui | Oui | zod, longueurs bornées |
| `POST /api/partenaires` | Oui (partenaire@ + accusé au candidat) | 5 | 3 | Oui | Oui | zod, longueurs bornées, SIRET 14 chiffres |
| `POST /api/newsletter` | Oui (confirmation) | 3 | 2 | Oui | Oui | zod |
| `POST /api/newsletter/confirm` | Non | Non | Non | Sans objet | Formulaire | Jeton |
| `GET /api/newsletter/unsubscribe` | Non | Non | Non | Sans objet | Sans objet | Jeton |
| `POST /api/webhooks/sanity` | Oui (annonce d'article aux abonnés, une fois par article, seulement à sa date de publication) | Non | Non | Sans objet | Sans objet | Signature Sanity (`SANITY_WEBHOOK_SECRET`), table `NewsletterEnvoi` |
| `POST /api/estimation` | Non | Oui | Sans objet | Non | Non | zod |
| `POST /api/estimation/events` | Non | Oui | Sans objet | Non | Non | zod |
| `POST /api/estimation/analyze` | Non | Oui | Sans objet | Non | Non | zod, sortie IA bornée |
| `POST /api/estimation/lead` | Oui (estimation détaillée) | 5 | 3 | Oui | Oui | zod, estimation existante requise |
| `POST /api/diagnostic` | Non | 3 analyses par 24 h (et 20 tentatives par 10 min, saisies invalides comprises) ; 10 analyses d'un même domaine (avec ou sans `www.`) par 24 h, comptées en base, enregistrement créé avant l'analyse (requêtes simultanées comprises) | Sans objet | Oui | Oui | zod (nom de domaine public, ni IP, ni port, ni chemin), domaine résolu vers une IP publique ; renvoie un jeton aléatoire (32 octets) stocké haché |
| `POST /api/diagnostic/rapport` | Oui (rapport au prospect seulement) | 5 par 24 h | 3 par 24 h | Oui | Oui | zod, jeton du résultat exigé (comparaison en temps constant, effacé après usage), un seul envoi par diagnostic (réservation atomique), résultats relus en liste blanche |
| `POST /api/diagnostic/rappel` | Oui (notification équipe, une fois) | 10 par 10 min | Sans objet | Sans objet | Formulaire (bouton POST, comme la newsletter) | Jeton de rappel cherché par son hash (index unique) |

### Appels sortants vers une adresse saisie (diagnostic sécurité)

Code : `src/lib/diagnostic/` (garde-fous repris de trinexta-studio, `src/lib/audit-seo/`).

| Contrôle | Mise en œuvre |
|---|---|
| Adresse publique avant la requête | `assertPublicUrl` : http(s) uniquement, ports 80 et 443, toutes les IP résolues publiques (v4 et v6, IPv4 embarquée comprise) |
| Adresse publique à la connexion (rebinding DNS) | agent undici `dispatcherPublic` qui refait le contrôle sur les adresses réellement utilisées |
| Redirections | 3 au plus, chacune re-vérifiée ; aucune pour les sondes de fichiers |
| Certificat TLS | résolution, contrôle des IP, puis `tls.connect` vers l'IP vérifiée avec `servername` |
| Volume et durée | page d'accueil lue sur 2 Mo au plus, sondes sur 512 octets, 8 s par requête, 20 s pour l'ensemble |
| Méthodes | GET et HEAD uniquement, user-agent `TrinextaDiagnostic/1.0` ; aucune exécution de JavaScript, aucun envoi de formulaire. Fichiers sensibles : HEAD seulement (type et taille), sauf `/.git/HEAD` (512 octets) ; aucune sonde si l'accueil redirige vers un autre domaine |
| Contenu du site analysé | Expressions régulières bornées (pas de temps quadratique), HTML analysé limité aux 512 premiers Ko ; aucun texte libre du site ne ressort (noms de cookies et valeurs Server, X-Powered-By, generator en liste blanche de caractères, sinon remplacés) |
| DNS | Résolutions bornées dans le temps (3 s, résolveur TXT à essais limités) ; socket TLS fermée par un minuteur absolu |

### Appels sortants vers l'espace client (boutique)

Code : `src/lib/boutique/api.ts`. Les pages `/boutique` lisent le catalogue dans l'API publique en lecture seule de l'espace client (ADR EC-0007 du dépôt `espace-client`, contrat `docs/api-boutique.md`).

| Contrôle | Mise en œuvre |
|---|---|
| Destination | Une seule base, `ESPACE_CLIENT_API_URL` (défaut `https://espace-client.trinexta.fr`), chemin `/api/public/boutique/` ; jamais une adresse saisie par un visiteur |
| Côté serveur uniquement | Appels depuis les Server Components et le sitemap ; aucun appel du navigateur vers l'API. Photos servies par `/_next/image`, hôte et chemin limités dans `next.config.ts` (`?l=160`, `480` ou `960` exactement) |
| Données envoyées | Aucune donnée personnelle : critères de catalogue (catégorie, marque, prix, recherche bornée à 80 caractères, tri, page) et adresses lisibles validées (`^[a-z0-9-]+$`) avant l'appel |
| Données reçues | Catalogue public : produits, prix de vente HT et TTC, disponibilité en texte, photos. Ni prix d'achat, ni marge, ni stock chiffré (exclus par le contrat de l’API, testé côté espace client) |
| Volume et durée | Cache serveur de 300 s (`fetch` `revalidate`), 8 s par requête ; la limite de l'API (300 requêtes par minute et par IP) est partagée par toutes les pages du serveur |
| Panne | Page de repli sans erreur technique, lien vers le contact ; sitemap réduit aux pages fixes |
| Données fictives | `BOUTIQUE_SIMULATION=1` sert un catalogue fictif, annoncé par un bandeau sur chaque page ; ignoré quand le site est la production (`isIndexable`) |
| Stockage | Aucun côté serveur : ni table, ni copie dans Sanity ; aucun script tiers ajouté. Panier dans le navigateur seulement (section 4) |
| Panier | Action serveur `chargerPanier` (`src/app/boutique/panier/actions.ts`) : relit dans l'API le nom, la photo et le prix des lignes du panier ; lignes revalidées (adresse, variante, quantité 1 à 500, 50 lignes au plus) ; aucune écriture. « Passer commande » envoie vers `https://boutique.trinexta.fr/commande?panier=` (espace client, lot 4C, contrat `docs/boutique-panier.md`) avec les seuls slugs, variantes et quantités, encodés en base64url ; ni prix, ni nom, ni donnée personnelle |

### Dépendances et secrets

| Contrôle | Résultat | Date |
|---|---|---|
| `npm audit --omit=dev` | Site : 0 vulnérabilité. Studio (`studio/`, lockfile séparé) : 45, dont 3 critiques, non traitées. Site : (`next-sanity` retiré, Prisma 7.10.1, `effect` et `mysql2` forcés par `overrides`) | 29/12/2026 |
| Version de Next.js | 16.4.3 | 25/10/2026 |
| Secrets dans le dépôt | Aucun trouvé (audit du 25/10/2026) | 25/10/2026 |
| `.env.example` sans valeurs réelles | Oui | 25/10/2026 |

## 7. Règles internes TRINEXTA

| Règle | Contrôle | Résultat |
|---|---|---|
| Aucun « garanti », « zéro panne », « moins cher », « 24h/24 » | grep sur `src/` | Conforme dans le code (#356). Blog Sanity : un article non conforme reste publié (E8) |
| Aucun tarif hors /serenite | grep « € » | Conforme, sauf le simulateur /estimation (fourchettes conservées par décision de la direction) et la boutique `/boutique` (prix publics du matériel, décision de la direction du 13/11/2026 ; montants lus dans l'API, jamais saisis dans le site) |
| Références clients autorisées seulement | relecture | Conforme |
| Charte navy #0A233E, bleu #5C92B8, blanc, jamais d'orange | grep couleurs + revue | Conforme depuis #357 (renard orange retiré) |
| Adresse support@trinexta.fr jamais publiée | grep | Conforme (#356) ; reste en variable interne de routage `SUPPORT_EMAIL` |
| Aucun chiffre sans source | relecture | Conforme dans le code (encart « 99,9 % / Zéro faille » retiré) ; article de blog E8 |
| Forme sociale SASU partout | grep « SAS » | Conforme (#359) |

## 8. Catalogue des tests

| # | Test | Type | Commande ou méthode | Fréquence | Dernier résultat | Date |
|---|---|---|---|---|---|---|
| T1 | Lint | Auto (CI) | `npm run lint` | Chaque PR | 0 erreur, 14 avertissements anciens | 25/10/2026 |
| T2 | Typage | Auto (CI) | `npm run typecheck` | Chaque PR | OK | 25/10/2026 |
| T3 | Règles de revue | Auto (CI) | `npm run check:review-rules` | Chaque PR | OK (règle `WHITE_ON_SECONDARY` ajoutée) | 25/10/2026 |
| T4 | Tests unitaires | Auto | `npx vitest run` | Chaque PR | 206 tests OK, dont ceux du diagnostic (`src/lib/diagnostic/*.test.ts`) ; **pas lancés par la CI** (E9) | 25/10/2026 |
| T5 | Build | Auto (CI) | `npm run build` | Chaque PR | OK en CI | 25/10/2026 |
| T6 | Vulnérabilités | Manuel | `npm audit --omit=dev` | Chaque PR (à automatiser, E9) | voir section 6 | 29/12/2026 |
| T7 | En-têtes de sécurité | Manuel | `curl -sI https://trinexta.fr/` | Trimestriel | OK sur staging | 25/10/2026 |
| T8 | Lighthouse mobile | Manuel | Lighthouse 12, 12 pages | Trimestriel | Moyennes staging : perf 94, accessibilité 95,5, bonnes pratiques 95,5 ; accueil 88 en perf (vidéo du hero) | 25/10/2026 |
| T9 | Accessibilité axe | Manuel | axe-core, 375 et 1280 px | Trimestriel | 0 violation sur 16 pages (local, après #357) ; /blog non testé faute d'accès Sanity en local | 25/10/2026 |
| T10 | Liens internes | Manuel | crawl de staging | Trimestriel | 0 lien cassé sur environ 70 URL, redirections 301 directes | 25/10/2026 |
| T11 | Consentement en navigateur | Manuel | navigation privée, onglet Réseau, avant accord puis après refus : aucune requête vers googletagmanager.com ni google-analytics.com ; après accord, `region1.google-analytics.com/g/collect` répond sans blocage CSP | Trimestriel et à chaque changement de script | **À faire** après mise en production de #359 | |
| T12 | Formulaires : piège, limites, JSON strict | Tests + local | `src/lib/security/anti-abus.test.ts` ; serveur local : `text/plain` → 400, piège → 200 sans traitement, 6e requête même IP → 429 | Chaque changement de route | OK | 25/10/2026 |
| T13 | Parcours réels | Manuel | contact, inscription newsletter avec confirmation, demande de rappel | Trimestriel | **À faire** après mise en production | |
| T14 | Clavier et menu mobile | Manuel + Playwright | Tab, Échap, 375 px | Trimestriel | OK (Échap ferme, focus rendu au burger, sous-menus repliés hors tabulation) | 25/10/2026 |
| T15 | Données structurées | Manuel | test des résultats enrichis | Trimestriel | JSON-LD valides, FAQ visibles (82 questions) | 25/10/2026 |
| T16 | Règles internes | Manuel | section 7 | Trimestriel | voir section 7 | 25/10/2026 |
| T17 | Diagnostic sécurité : garde-fous et faux positifs | Tests | `src/lib/diagnostic/*.test.ts` : IP internes, préfixes IPv6 particuliers et ports refusés, agent qui refuse localhost à la connexion, redirection vers une IP interne refusée, site qui répond 200 partout sans faux positif, aucune sonde vers un autre domaine, HEAD seul pour `.env`, accueil en 3xx, regex sur 2 Mo hostiles < 200 ms, textes du site jamais recopiés, délai global, jeton ; `rapport.integration.test.ts` sur base réelle (`TEST_DATABASE_URL`) : jeton absent, faux, réutilisé, envoi unique, rappel | Chaque changement du diagnostic | OK (intégration lancée en local, pas en CI) | 25/10/2026 |
| T19 | Boutique : client de l'API, données structurées, sitemap, panier | Tests | `src/lib/boutique/*.test.ts` : panier (lignes du navigateur revalidées, champ inconnu ignoré, regroupement, bornes, expiration à 24 heures, signalement des changements de prix, encodage base64url de la commande vérifié sur l'exemple du contrat, longueur maximale, totaux indicatifs) ; dernier jour d'une promotion à fin exclue, heure de Paris ; réponse lue avec cache de 300 s, 404 → introuvable, 429 et délai dépassé → repli, adresse mal formée jamais transmise, paramètres d'URL filtrés, canonique sans tri ni filtre, JSON-LD Product (prix TTC, BackOrder ou InStock, EAN validé), AggregateOffer des kits, ItemList, sitemap avec et sans API, réponses simulées jamais en production | Chaque changement de la boutique | 29 tests OK | 16/11/2026 |
| T18 | Diagnostic sécurité de bout en bout | Manuel | `/diagnostic-securite` sur staging : analyse d'un domaine réel, 4e analyse le même jour refusée, rapport reçu une fois, bouton « Être rappelé » → notification équipe, e-mail effacé à J+30 sans rappel | Après mise en production | OK sur staging (analyses de trinexta-studio.fr, trinexta.fr, trinexta.com ; 4e refusée avec message clair ; rapport reçu depuis contact@trinexta.fr ; confirmation par bouton POST puis notification reçue sur contact@). Défauts trouvés et corrigés : numéro absent du message de limite (#366), rapport mal rendu dans Outlook bureau et mention « adresse sans réponse » fausse (#367). Reste : effacement à J+30, après planification du cron (E3) | 26/10/2026 |

## 9. Écarts connus

| # | Écart | Gravité | Responsable | Échéance | Statut |
|---|---|---|---|---|---|
| E1 | Aucune purge des demandes de contact et de rappel alors que 3 ans sont annoncés | Important | Claude (script), Valoux (planification sur le VPS) | Novembre 2026 | Ouvert |
| E2 | Adresses désinscrites de la newsletter conservées sans durée | Mineur | Claude | Avec E1 | Ouvert |
| E3 | Purge des estimations et des diagnostics sécurité : script présent (`npm run purge:estimates`), planification sur le VPS non vérifiée | Important | Valoux | Novembre 2026 | Ouvert |
| E4 | CGV : article 23 « acheteurs non professionnels » ajouté le 17/11/2026 (structure des CGV consommateurs de LDLC, alignée sur les textes de la boutique). Reste : relecture par un juriste ; **médiateur de la consommation à désigner** (`MEDIATEUR_CONSOMMATION`, obligatoire avant la première vente à un particulier) ; reprise gratuite des équipements usagés (un pour un) à trancher | Important | Valoux (juriste, médiateur) | Avant la première vente à un particulier | En cours |
| E5 | Bandeau cookies servi par jsDelivr (IP des visiteurs transmise, CSP élargie) | Mineur | Claude | Décembre 2026 | Ouvert |
| E6 | `'unsafe-inline'` dans la CSP des scripts | Mineur | Hyosua (`@trinexta/core`, nonces) | Avec le socle | Ouvert |
| E7 | `next-sanity` installe l'outillage Sanity en production (vulnérabilités) | Important | Claude | Novembre 2026 | Corrigé le 29/12/2026 : remplacé par `@sanity/client` et `@portabletext/react` |
| E8 | Article « Pourquoi externaliser votre support IT » (24/7, montants, cas fictif) encore publié ; redirection 301 dans la PR #354 | Bloquant (règle interne) | Valoux (dépublier dans Sanity, merger #354) | Dès que possible | Ouvert |
| E9 | La CI ne lance ni les tests, ni `npm audit`, ni Lighthouse, axe, en-têtes ; déploiement possible CI rouge, pas de retour arrière en production | Important | Claude (workflow commun), Hyosua | Novembre 2026 | Ouvert |
| E10 | Nginx : transmission de `X-Real-IP` à confirmer sur le VPS | Important | Valoux | 26/10/2026 | Corrigé le 26/10/2026 : `proxy_set_header X-Real-IP` ajouté sur trinexta.fr et staging, `server_tokens off` sur le serveur ; limite par visiteur vérifiée par T18 |
| E11 | Limites par IP du diagnostic en mémoire : remises à zéro à chaque redémarrage de PM2 (la limite par domaine, comptée en base, tient) | Mineur | Claude (avec `@trinexta/core`) | Décembre 2026 | Ouvert |
| E12 | Capture du formulaire de rapport du diagnostic par le widget LeadSynch non vérifiée ; si le widget capture l'e-mail, il le conserve au-delà des 30 jours annoncés | Important | Valoux | Avec T18 | Ouvert |
| E13 | Test d'intégration du rapport (base réelle) non lancé par la CI | Mineur | Claude (avec E9) | Novembre 2026 | Ouvert |
| E14 | Boutique : vente aux particuliers sans CGV boutique ni information précontractuelle en ligne (rétractation, garanties légales, médiateur). Aucune vente en ligne tant que le tunnel n'existe pas : le bouton « Commander » ouvre une demande au formulaire de contact, confirmée par devis | Important | Valoux (CGV, médiateur), Claude (lot 4C) | Avant l'ouverture du paiement en ligne | Ouvert |

## 10. Historique

| Date | Événement | Lien |
|---|---|---|
| 30/12/2026 | CGV, article Sérénité : engagement de satisfaction ajouté (décision du président du 30/12/2026) : insatisfaction avérée et non corrigée, fin anticipée d'un commun accord avec préavis de 2 mois ; matériel et licences commandés toujours dus. Accueil, `/serenite` et `/infogerance` alignés. Relecture par un juriste à faire (E4) | PR feat/engagement-satisfaction |
| 30/12/2026 | CGV et niveaux de service : isolement du poste en cas d'alerte de sécurité hors horaires (pratique confirmée par le président le 30/12/2026), sans engagement de délai ; surveillance humaine permanente et MDR toujours exclus. Accueil, `/serenite`, `/cybersecurite` et `/support-informatique` alignés | PR feat/alertes-hors-horaires |
| 28/12/2026 | CGV, article 9 : clause « premier mois remboursé » retirée (décision du président du 07/12/2026), matériel et licences commandés toujours dus ; version datée du 28/12/2026, contrats antérieurs inchangés. Accueil, `/serenite` et `/infogerance` alignés. Relecture par un juriste toujours à faire (E4) | PR fix/retrait-premier-mois-rembourse |
| 28/12/2026 | Mesure d'audience : événements GA4 `contact_start`, `click_phone` et `click_email` ajoutés, après accord du visiteur seulement ; ni numéro, ni adresse, ni valeur saisie transmis. Aucun nouveau traceur ni sous-traitant | PR feat/seo-conversion-cahier-des-charges |
| 28/12/2026 | Formulaire de contact : les choix facultatifs laissés vides (nombre de postes, moment du rappel) bloquaient l'envoi sans message ; corrigé, avec un message si l'envoi est refusé. Mêmes données collectées | PR fix/formulaire-contact-envoi |
| 06/12/2026 | Boutique : la demande de cotation passe sur la boutique (boutique.trinexta.fr/commande/cotation, espace client) : formulaire complet et compte obligatoire, traitement décrit dans le dossier de conformité de l'espace client. Le site ne transmet que le panier encodé (aucune donnée personnelle) ; le stockage de session `trinexta_boutique_cotation` et le préremplissage du formulaire de contact sont retirés | PR feat/boutique-cotation-compte |
| 06/12/2026 | Boutique : demande de cotation à partir de 10 postes. Elle passe par le formulaire de contact existant (même route `POST /api/contact`, mêmes protections et même conservation), le panier y arrive par le stockage de session `trinexta_boutique_cotation` (ajouté à la politique cookies). Aucune nouvelle donnée personnelle | PR feat/boutique-cotation |
| 03/12/2026 | Boutique : panier sans compte conservé 24 heures (au lieu de 30 jours), signalement des hausses et baisses de prix depuis la dernière visite (`trinexta_boutique_prix_vus`, ajouté à la politique cookies) | PR feat/boutique-panier-24h |
| 24/11/2026 | Formulaire `/partenaires` exclu de la capture automatique du widget LeadSynch (`data-leadsynch-ignore`) : les candidatures (dont le SIRET) n'étaient pas censées partir dans le CRM et le candidat recevait deux e-mails | PR fix/partenaires-hors-leadsynch |
| 20/11/2026 | Page `/partenaires` (programme d'apporteurs d'affaires) : formulaire de candidature envoyé par e-mail à partenaire@trinexta.fr, aucun stockage sur le site, nouvelle route `POST /api/partenaires` | PR feat/page-partenaires |
| 25/10/2026 | Audit complet en 5 axes (sécurité, SEO/GEO, ergonomie, conformité, qualité) | `trinexta-fondations/docs/audits/2026-10-25/` |
| 25/10/2026 | Sécurité des formulaires, Next.js 16.4.3 | PR #355 |
| 25/10/2026 | Conformité RGPD, cookies, mentions légales | PR #356, mise en production par #359 |
| 25/10/2026 | SEO, accessibilité, charte | PR #357, mise en production par #359 |
| 25/10/2026 | Forme sociale SASU, ligne particuliers des CGV, création de ce dossier | PR #359 et suivante |
| 27/10/2026 | CGV Sérénité : période d'essai de 3 mois (résiliation sans préavis, durée minimale d'Essentiel non opposable), rapports trimestriel (Essentiel) et mensuel (Complète). Page /serenite : cas clients réels anonymisés (secteur et taille, aucun nom), situations types présentées comme telles | PR feat/serenite-offre-hormozi |
| 02/12/2026 | Boutique : frais de livraison annoncés sur la fiche, le panier et les questions fréquentes, lus dans l'API de l'espace client (`GET /livraison`, lecture seule, aucune donnée personnelle) ; texte sans montant si l'API ne répond pas | PR feat/boutique-frais-livraison |
| 17/11/2026 | CGV : article 23 pour les acheteurs non professionnels de la boutique (rétractation, garanties légales, livraison, réclamations), articles 2 et 14 alignés | PR feat/cgv-particuliers |
| 16/11/2026 | Boutique : panier dans le navigateur (`trinexta_boutique_panier`, ajouté à la politique cookies), page `/boutique/panier` non indexée, commande transmise à boutique.trinexta.fr | PR feat/boutique-panier |
| 16/11/2026 | Boutique de matériel (lot 4B) : pages `/boutique` en lecture de l'API de l'espace client, aucune donnée stockée, besoin « Commander du matériel » au formulaire de contact | PR feat/boutique-catalogue |
| 25/10/2026 | Diagnostic sécurité gratuit : nouvelle collecte, trois routes publiques, appels sortants bridés, politique de confidentialité (article 14), puis correctifs de la relecture de sécurité (ReDoS, jeton du rapport, rappel par bouton, sondes HEAD) | PR #362 |
