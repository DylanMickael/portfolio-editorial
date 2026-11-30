# Dylan Rakotonarivo — Portfolio

[Voir le portfolio](https://dylanmickael.github.io/portfolio-editorial/) · [Version anglaise](https://dylanmickael.github.io/portfolio-editorial/?lang=en)

Landing page personnelle en français et anglais, modes clair et sombre, photo fournie par Dylan, sites MIEL/JK Glow/Gazela, mémoire et captures ADES, parcours et distinctions. Quatre accompagnements : présence en ligne, digitalisation, automatisation/IA, formation en entreprise.

## Développer le site

```sh
npm ci
npm run build
python3 -m http.server --directory dist 4173
```

Ouvrir http://localhost:4173. Le build compile la base Markdown, génère le dictionnaire anglais et copie le site dans `dist/` et `docs/`. GitHub Pages publie `main`, dossier `/docs`.

- `index.html`, `styles.css` : contenu et composition.
- `locale.js`, `locales/en.json` : changement de langue, métadonnées, libellés et préférences locales. `translations.js` est généré au build.
- `script.js` : mouvements GSAP et les deux facettes de l’accueil.
- `features.js` : assistant et demande de projet en trois étapes.
- `public-config.js` : adresse publique de l’API, sans clé privée.
- [DESIGN.md](DESIGN.md), [ASSETS.md](ASSETS.md), [recherche](research/PARCOURS.md) : direction, provenance et preuves.

## Prix, offres et textes

- `pricing.json` : seul fichier à modifier pour changer les prix et le taux EUR. `npm run build` met à jour la page, l'estimateur, les données structurées et la base de l'assistant.
- `site.css` : styles. `motion.js` : animations GSAP (ScrollSmoother, ScrollTrigger, SplitText, DrawSVG). `points.js` : portrait WebGL du hero. `features.js` : formules, formulaire, chatbot.
- `npm test` vérifie aussi que chaque texte français a sa traduction anglaise (`node scripts/i18n-check.mjs` liste les manques).

## Mise en ligne (dans cet ordre)

```sh
npm run build && npm test
supabase db push --linked                 # migration 202611300002, nouveaux choix de budget
supabase functions deploy portfolio-api   # budgets et prix de la nouvelle grille
git add -A && git commit -m "feat: business layer" && git push origin main
```

Publier la page avant la fonction ferait perdre le budget choisi et laisserait l'assistant citer les anciens prix.

## Backend Supabase

Projet `portfolio-dylan`, référence `ubocmvvgozuzmigwjoga`, région Paris.

[Demandes reçues — Table Editor](https://supabase.com/dashboard/project/ubocmvvgozuzmigwjoga/editor) : ouvrir `project_enquiries`. Les colonnes `status` permettent de suivre `new`, `contacted`, `closed`. Les demandes ne déclenchent pas d’e-mail automatique ; elles sont consultables dans le tableau de bord privé.

[Edge Function](https://supabase.com/dashboard/project/ubocmvvgozuzmigwjoga/functions/portfolio-api) : actions `chat` et `enquiry`. La clé Groq est un secret Supabase et ne fait pas partie du build public. Aucun compte visiteur n’est nécessaire.

L’assistant récupère jusqu’à trois passages dans `knowledge/*.md`, en français ou anglais, puis fait générer une réponse par Groq. La recherche est lexicale, adaptée à cette petite base, avec normalisation des accents et des pluriels ; elle n’utilise pas d’embeddings. Les réponses montrent les sources. Les questions sans passage pertinent reçoivent une réponse explicite sans appel au modèle. L’assistant ne peut pas accéder à ADES ou exécuter des actions.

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

## Vérifications

```sh
npm test
npm run build
```

Recherche de sources testée sur le web, ADES, formations, questions inconnues et résultats HIU. Vérifications navigateur : français/anglais × clair/sombre × 320/390/768/1440 px, sans débordement ni image cassée ; changement de facette, sélection d’offre et validation des étapes. Réception réelle d’une demande et nouvelle tentative idempotente vérifiées, puis données de test supprimées. Accès anonyme aux demandes et à la fonction de limitation refusé. Une régression couvre deux demandes successives après changement d’offre.

Revue visuelle indépendante effectuée ; contraste des champs et réinitialisation de l’idempotence corrigés. Le contrôle automatique Taste n’a pas pu tourner faute de Chrome local ; captures et vérifications ont utilisé Chromium dans le conteneur ADES.
