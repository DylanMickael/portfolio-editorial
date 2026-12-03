# Migration vers Cloudflare Pages

Date : 2026-12-03. Migration autorisée, préparation locale en cours.

## Préparation livrée

Le build génère `dist/_headers` : HSTS, `nosniff`, Referrer-Policy et cache des assets
reprennent `vercel.json`. Aucune nouvelle dépendance. Le dossier `docs/` reste une copie
générée pour la compatibilité des tests ; sa présence ne nécessite pas de publier GitHub Pages.

Contrôles : `npm run build` réussi et `npm test` : 66 tests réussis. Ces tests sont locaux
et ne prouvent pas un déploiement Cloudflare. Le projet n'expose pas de script TypeScript
de typecheck ; les sources du build sont en JavaScript.

## Configuration cible

- Cloudflare Pages Free, dépôt `DylanMickael/portfolio-editorial`, branche `main`.
- Build : `npm run build` ; sortie : `dist` ; runtime Node 22 ou supérieur compatible.
- Domaine principal : `dylanrakotonarivo.com` ; redirection `www` vers l'apex à configurer
  dans Cloudflare. Les redirections par domaine ne sont pas prises en charge par le
  fichier Pages `_redirects`.
- Supabase conserve l'assistant et les demandes. Les origines temporaires ne sont pas
  autorisées par défaut : tester sur le domaine final ou autoriser précisément la recette.
- Recréer et contrôler la zone DNS entière avant la bascule des NS. Mail et workspace
  restent dirigés vers leurs hébergements actuels, en DNS only.

## Contrôles locaux Cloudflare

Wrangler 4.170.0 en émulation locale : 10 URL contrôlées (pages, sitemap, robots, CSS,
police et chemin inexistant), codes 200/404 attendus et en-têtes présents. `_headers`
analysé en deux règles valides. Il s'agit d'une simulation locale, sans compte Cloudflare.
Archive préparée : 96 fichiers publics ; DNS publics relevés avant bascule. Les fichiers
de travail restent dans `/tmp` et ne constituent pas un export complet de la zone DNS.

## État réel et suite

Aucun projet Cloudflare ni changement DNS créé à cette étape. La reconnexion Google
est demandée par le fournisseur dans les navigateurs existants. La production Vercel
est conservée jusqu'à validation de Cloudflare sur le domaine final.

GitHub Pages désactivé le 2026-12-03 à 18:11 UTC : suppression de la publication par
l'API GitHub, réponse 204. Le dépôt source est conservé. Cette étape peut précéder la
bascule, car le domaine principal reste servi par Vercel.

`vercel.json` désactive les nouveaux déploiements depuis Git (`git.deploymentEnabled:
false`), conformément au schéma officiel. Cela ne retire pas la production actuelle.

Prochaine action : terminer la connexion du compte, créer Pages et tester le déploiement
temporaire ; puis vérifier DNS/HTTPS/mail/workspace avant de retirer les anciens hébergements.
