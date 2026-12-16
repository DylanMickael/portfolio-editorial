# Migration vers Cloudflare Pages

Date : 2026-12-03. **Migration terminée** : domaine principal sur Cloudflare Pages Free,
HTTPS actif, GitHub Pages désactivé et ancien projet Vercel en pause.

## Préparation livrée

Le build génère `dist/_headers` : HSTS, `nosniff`, Referrer-Policy et cache des assets
reprennent `vercel.json`. Aucune nouvelle dépendance. Le dossier `docs/` reste une copie
générée pour la compatibilité des tests ; sa présence ne nécessite pas de publier GitHub Pages.

Contrôles : `npm run build` (export statique Next.js) réussi et `npm test` : 52 tests réussis. Ces tests sont locaux
et ne prouvent pas un déploiement Cloudflare. Le projet n'expose pas de script TypeScript
de typecheck ; les sources du build sont en JavaScript.

## Configuration effective

- Cloudflare Pages Free, dépôt `DylanMickael/portfolio-editorial`, branche `main`.
- Build : `npm run build && npm test` ; sortie : `dist` ; variable `NODE_VERSION=22`.
- Domaine Pages actif : `dylanrakotonarivo.com` ; redirection `www` vers l'apex configurée
  dans Cloudflare (301, chemin et paramètres conservés). Les redirections par domaine ne sont pas prises en charge par le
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

Projet Pages `dylanrakotonarivo`, relié uniquement au dépôt `portfolio-editorial` sur
`main`. Premier déploiement réel `c63ff1ae-185b-4a21-b789-6208b6286015`, réussi le
2026-12-03 à 18:27 UTC depuis `f6d38a0`. URL : https://dylanrakotonarivo.pages.dev.

Contrôles réels : 20 URL, codes 200/404 et en-têtes attendus ; affichage 1440 et 390 px
sans débordement, image cassée ni erreur JavaScript. L'API assistant répond en 200 avec
`{action:"chat", question:"bonjour"}` et l'origine du domaine principal. Ce dernier test
ne prouve pas encore le parcours navigateur sur le domaine final.

Zone DNS complète Northwest inventoriée : 14 records, dont le DKIM
`postal-09kbur._domainkey`, absent de l'import automatique. Zone Cloudflare comparée aux
12 records de données (hors NS source), puis contrôlée sur ses deux serveurs : 16
comparaisons conformes pour les entrées non web. Mail et workspace restent en DNS only.

NS changés chez Northwest : `porter.ns.cloudflare.com`, `sneh.ns.cloudflare.com`.
Le registre confirme la délégation ; Cloudflare est actif depuis 18:41 UTC et Universal
SSL est actif. L'apex est un CNAME proxifié vers `dylanrakotonarivo.pages.dev`, avec domaine
Pages et validation actifs. `www` est un CNAME proxifié vers l'apex : sa seule fonction
est la redirection Cloudflare, couverte par Universal SSL. Aucun rattachement Pages
supplémentaire n'est nécessaire pour ce nom de redirection.

L'ancienne zone Northwest pointe également les deux adresses web vers Cloudflare
(`104.21.50.48`, TTL 60), pour les résolveurs conservant ses anciens NS en cache. Cette IP
sert uniquement à la transition ; la configuration courante est le CNAME Pages. Les
32 comparaisons DNS sur les quatre anciens/nouveaux NS confirment la préservation du
mail, DKIM, SPF, DMARC, joker et workspace. Aucun envoi réel d'e-mail n'a été testé.

GitHub Pages désactivé le 2026-12-03 à 18:11 UTC : suppression de la publication par
l'API GitHub, réponse 204. Le dépôt source est conservé. Cette étape peut précéder la
bascule, car le domaine principal reste servi par Vercel.

`vercel.json` désactive les nouveaux déploiements depuis Git (`git.deploymentEnabled:
false`). Le projet Vercel `dylanrakotonarivo` a été mis en pause à 18:57 UTC après
expiration du cache de l'ancien A : API HTTP 200, ancien alias Vercel HTTP 503. Le projet
reste conservé pour un retour arrière, sans nouvelle publication.

Après la pause Vercel : les 20 URL du domaine final restent conformes et servies par
Cloudflare, sans en-tête Vercel ; `www` et HTTP redirigent en 301 ; le workspace répond
`{"ok":true}`. Le formulaire a été testé dans le navigateur avec son honeypot activé :
succès affiché, sans demande enregistrée ni notification. Cela ne constitue pas un
nouveau test de persistance d'une demande commerciale.

Publication suivante : modifier les sources, exécuter les contrôles, committer puis
pousser `main`. Cloudflare construit et publie automatiquement. Aucune étape de migration
restante ; les anciens hébergements ne doivent pas être réactivés.
