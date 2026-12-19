# Dylan Rakotonarivo — Portfolio

[Voir le portfolio](https://dylanrakotonarivo.com/) · [Version anglaise](https://dylanrakotonarivo.com/?lang=en)

Site Next.js (App Router, export statique) en français et en anglais, modes clair et sombre : accueil, services, boutique (formations, guides, automatisations), réalisations, à propos, questions, contact, commande et paiement. Assistant en messagerie.

## Développer le site

```sh
npm ci
npm run dev      # http://localhost:3000
npm run build    # export statique dans dist/
npm run start    # sert dist/ sur http://localhost:4173
```

- `app/(fr)/…` et `app/(en)/en/…` : routes, une par page et par langue (deux layouts racine, un par langue). `app/sitemap.js`, `app/robots.js` : SEO.
- `components/views/` : les pages. `components/ui/` : blocs partagés (titres, cartes, prix, maquettes, FAQ, carrousel). `components/shell/` : en-tête, pied de page, assistant, animations (GSAP + Lenis). `components/forms/` : devis et commande. `components/shop/` : boîte d’achat.
- `content/` : tous les textes (`fr.mjs`, `en.mjs`), le catalogue et les prix (`data.mjs`). Les pages ne contiennent aucun texte en dur.
- `lib/` : liens et formats (`format.js`), métadonnées et JSON-LD (`seo.js`), envoi des demandes (`enquiry.js`).
- Styles : Tailwind CSS v4 (`styles/globals.css`, jetons du design exposés à Tailwind) au-dessus des styles de composants Lemuria (`styles/site.css`).
- `assets/` : images et polices ; le build copie dans `dist/` seulement celles que les pages utilisent. `public/` : favicon, logo, `_headers`, `_redirects`, manifeste.
- [DESIGN.md](DESIGN.md), [ASSETS.md](ASSETS.md) : direction et provenance.
- [MAINTENANCE.md](MAINTENANCE.md) : ce qu’il faut contrôler à chaque mise à jour (prix, deux langues, assistant, aperçu, mise en ligne). À lire avant toute modification.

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

## Hébergement Cloudflare Pages

Le site est statique : Cloudflare Pages Free publie le projet `dylanrakotonarivo`, relié
au dépôt `DylanMickael/portfolio-editorial`, branche `main`. Chaque push déclenche
`npm run build && npm test`, puis publie `dist/` si les contrôles passent. Node est fixé
par `NODE_VERSION=22` dans Cloudflare.

- Production : https://dylanrakotonarivo.com/
- Adresse Pages : https://dylanrakotonarivo.pages.dev/
- `www` redirige en 301 vers le domaine principal, avec le chemin et les paramètres.
- Le build génère `_headers` pour HSTS, `nosniff`, Referrer-Policy et le cache des assets.
  Le fichier racine `404.html` conserve les vrais codes 404.

```sh
npm run build && npm test
# Commit the intended source changes, then publish:
git push origin main
```

Le domaine reste enregistré chez Northwest ; la zone DNS est gérée chez Cloudflare
(`porter.ns.cloudflare.com`, `sneh.ns.cloudflare.com`). Le mail reste chez Northwest.
Le sous-domaine `workspace` reste en DNS only vers `51.21.22.96` : l'application et sa
base ne sont pas hébergées sur Pages.

L'assistant et le formulaire utilisent toujours Supabase (`public-config.js`), avec
les mêmes origines autorisées. Aucun secret serveur n'est envoyé dans le build statique.

GitHub Pages est désactivé. `vercel.json` bloque les nouveaux déploiements Vercel depuis
Git ; l'ancien projet Vercel est en pause et les contrôles de transition sont consignés
dans [DEPLOYMENT.md](DEPLOYMENT.md). Ne pas relancer de déploiement Vercel.

## Vérifications

```sh
npm test
npm run build
```

Recherche de sources testée sur le web, ADES, formations, questions inconnues et résultats HIU. Vérifications navigateur : français/anglais × clair/sombre × 320/390/768/1440 px, sans débordement ni image cassée ; changement de facette, sélection d’offre et validation des étapes. Réception réelle d’une demande et nouvelle tentative idempotente vérifiées, puis données de test supprimées. Accès anonyme aux demandes et à la fonction de limitation refusé. Une régression couvre deux demandes successives après changement d’offre.

Revue visuelle indépendante effectuée ; contraste des champs et réinitialisation de l’idempotence corrigés. Le contrôle automatique Taste n’a pas pu tourner faute de Chrome local ; captures et vérifications ont utilisé Chromium dans le conteneur ADES.
