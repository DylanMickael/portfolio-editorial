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

## État réel et suite

Aucun projet Cloudflare ni changement DNS créé à cette étape. La reconnexion Google
est demandée par le fournisseur dans les navigateurs existants. La production Vercel
et le miroir GitHub Pages sont conservés jusqu'à validation de Cloudflare sur le domaine
final ; leur arrêt est explicitement demandé et reste à effectuer après cette validation.

Prochaine action : terminer la connexion du compte, créer Pages et tester le déploiement
temporaire ; puis vérifier DNS/HTTPS/mail/workspace avant de retirer les anciens hébergements.
