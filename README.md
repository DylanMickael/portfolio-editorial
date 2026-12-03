# Dylan Rakotonarivo — Portfolio

[Voir le portfolio](https://dylanrakotonarivo.com/) · [Version anglaise](https://dylanrakotonarivo.com/?lang=en)

Site de 16 pages en français et anglais, modes clair et sombre : accueil, services et cinq pages de service (dont la formation), réalisations et quatre études, à propos, questions, contact. Assistant en messagerie, prix de départ affichés.

## Développer le site

```sh
npm ci
npm run build
python3 -m http.server --directory dist 4173
```

Ouvrir http://localhost:4173. Le build compile la base Markdown, génère le dictionnaire anglais et copie le site dans `dist/` et `docs/`. `docs/` reste utilisé par les tests ; sa présence n'implique pas une publication GitHub Pages.

- `src/services.mjs` : contenu des services, des réalisations, de la méthode et des questions. `scripts/pages.mjs` : les pages. `src/layout.html` : en-tête, messagerie, pied de page. Ne pas modifier `dist/` ni `docs/`, ils sont générés.
- `locale.js`, `locales/en.json` : langue, thème et traductions. `translations.js` est généré au build.
- `src/seo.json` : titres et descriptions de chaque page. Défilement : `lenis` (MIT).
- `features.js` : prix affichés et demande en trois étapes. `chat.js` : messagerie. `motion.js`, `points.js` : animations.
- `public-config.js` : adresse publique de l’API, sans clé privée.
- [DESIGN.md](DESIGN.md), [ASSETS.md](ASSETS.md), [recherche](research/PARCOURS.md) : direction, provenance et preuves.

## Prix, offres et textes

- `pricing.json` : seul fichier à modifier pour changer les prix et le taux EUR. `npm run build` met à jour la page, l'estimateur, les données structurées et la base de l'assistant.
- `site.css` : styles. `motion.js` : animations GSAP (ScrollSmoother, ScrollTrigger, SplitText, DrawSVG). `points.js` : portrait WebGL du hero. `features.js` : formules, formulaire, chatbot.
- `npm test` vérifie aussi que chaque texte français a sa traduction anglaise (`node scripts/i18n-check.mjs` liste les manques).

## Mise en ligne (dans cet ordre)

```sh
npm run build && npm test
supabase db push --linked                                # seulement si une migration est en attente
supabase functions deploy portfolio-api --no-verify-jwt  # assistant, base de connaissances, notification
git add -A && git commit && git push origin main
```

Publier la page avant la fonction ferait perdre le budget choisi et laisserait l'assistant citer les anciens prix.

## Backend Supabase

Projet `portfolio-dylan`, référence `ubocmvvgozuzmigwjoga`, région Paris.

[Demandes reçues — Table Editor](https://supabase.com/dashboard/project/ubocmvvgozuzmigwjoga/editor) : ouvrir `project_enquiries`. Les colonnes `status` permettent de suivre `new`, `contacted`, `closed`. Elles sont consultables dans le tableau de bord privé.

### Recevoir un e-mail à chaque demande (gratuit)

`notify.ts` envoie un e-mail par [Resend](https://resend.com) (offre gratuite). Tant que les deux secrets ci-dessous manquent, aucun e-mail ne part et les demandes sont enregistrées normalement. L’e-mail contient le service, le budget, la langue et un lien : ni nom, ni adresse, ni message du visiteur.

1. Créer un compte Resend avec l’adresse qui doit recevoir les e-mails (sans domaine vérifié, Resend n’écrit qu’à cette adresse), puis une clé API « Sending access ».
2. Dans [les secrets de la fonction](https://supabase.com/dashboard/project/ubocmvvgozuzmigwjoga/functions/secrets), ajouter `RESEND_API_KEY` et `NOTIFY_EMAIL`. Aucun redéploiement.

[Edge Function](https://supabase.com/dashboard/project/ubocmvvgozuzmigwjoga/functions/portfolio-api) : actions `chat` et `enquiry`. La clé Groq est un secret Supabase et ne fait pas partie du build public. Aucun compte visiteur n’est nécessaire.

L’assistant (`assistant.ts`) tient compte des quatre derniers messages, refuse tout montant absent de ses sources et récupère jusqu’à quatre passages dans `knowledge/*.md`, en français ou anglais, puis fait générer une réponse par Groq. La recherche est lexicale, adaptée à cette petite base, avec normalisation des accents et des pluriels ; elle n’utilise pas d’embeddings. Les réponses montrent les sources. Les questions sans passage pertinent reçoivent une réponse explicite sans appel au modèle. L’assistant ne peut pas accéder à ADES ou exécuter des actions.

Les demandes sont validées côté serveur et enregistrées dans une table protégée par RLS, sans droits publics. Une clé d’idempotence évite les doublons en cas de nouvelle tentative. Les conversations ne sont pas enregistrées dans la base du portfolio.

Limites par adresse réseau hachée : 15 questions et 4 demandes par 10 minutes ; maximum de 400 appels de génération par fenêtre de 24 heures. Les origines web autorisées sont limitées au portfolio et aux adresses locales de développement. Ces limites restent nécessaires même si CORS ne constitue pas une authentification.

### Déployer le backend

Avec Supabase CLI 3.4+ connecté au bon compte :

```sh
supabase link --project-ref ubocmvvgozuzmigwjoga --yes
supabase db push --remote --yes
node scripts/build-knowledge.mjs
supabase secrets set --env-file .env.local --remote --yes
supabase functions deploy portfolio-api --no-verify-jwt --remote --yes
```

Copier `.env.example` en `.env.local` pour une configuration locale, sans committer les secrets. Modèle configuré : `openai/gpt-oss-20b`, vérifié dans la liste des modèles accessibles au compte. Mettre à jour la base publique puis redéployer la fonction pour changer les réponses.

## Héberger sur Vercel

**Migration Cloudflare en cours (2026-12-03)** : les nouveaux déploiements Vercel depuis
Git sont désactivés dans `vercel.json`. La production existante reste le relais jusqu'à
validation de Cloudflare sur le domaine final. Ne pas lancer de nouvelle publication
Vercel avec les commandes historiques ci-dessous. État détaillé : [DEPLOYMENT.md](DEPLOYMENT.md).

Le site est statique : `npm run build` écrit `dist/`, sans serveur. `vercel.json` fixe la commande de build, le dossier de sortie, la redirection vers les URL avec barre finale et les en-têtes de sécurité (HSTS, `nosniff`, cache des médias).

Projet Vercel `dylanrakotonarivo` (compte `mickaelrakotonarivo`), déployé depuis ce dépôt le 2026-12-03 : production sur https://dylanrakotonarivo.vercel.app, alias et domaine `dylanrakotonarivo.com` attachés au projet.

```sh
npx vercel link --project dylanrakotonarivo   # une fois
npx vercel deploy --prod --yes
```

Le domaine est basculé sur Vercel depuis le 2026-12-03. Zone DNS chez Northwest, `workspace` restant sur le VPS :

| Nom | Type | Valeur |
| --- | --- | --- |
| `@` | A | `216.198.79.1` |
| `www` | A | `216.198.79.1` |
| `workspace` | A | `51.21.22.96` (inchangé) |

Un `A` vers l’adresse anycast de Vercel suffit pour les deux noms ; le CNAME `cname.vercel-dns.com` reste une alternative équivalente pour `www`. Contrôle : `npx vercel domains verify dylanrakotonarivo.com`, certificat au besoin par `npx vercel certs issue dylanrakotonarivo.com`.

Pour un déploiement automatique à chaque `git push`, connecter le dépôt GitHub dans les réglages du projet (l’import automatique ne se fait pas par la CLI).

L’assistant et les demandes restent sur la fonction Supabase (`public-config.js`) : changer d’hébergeur ne change rien à l’API. Le workspace n’est pas concerné par Vercel (base libSQL sur volume, conteneurs navigateur).

## Vérifications

```sh
npm test
npm run build
```

Recherche de sources testée sur le web, ADES, formations, questions inconnues et résultats HIU. Vérifications navigateur : français/anglais × clair/sombre × 320/390/768/1440 px, sans débordement ni image cassée ; changement de facette, sélection d’offre et validation des étapes. Réception réelle d’une demande et nouvelle tentative idempotente vérifiées, puis données de test supprimées. Accès anonyme aux demandes et à la fonction de limitation refusé. Une régression couvre deux demandes successives après changement d’offre.

Revue visuelle indépendante effectuée ; contraste des champs et réinitialisation de l’idempotence corrigés. Le contrôle automatique Taste n’a pas pu tourner faute de Chrome local ; captures et vérifications ont utilisé Chromium dans le conteneur ADES.
