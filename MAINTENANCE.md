# Maintenance : ce qu'il faut contrôler à chaque mise à jour

Pour tout agent (ou humain) qui modifie le portfolio. À lire avant de toucher au dépôt, puis à suivre dans l'ordre.
Le [README](README.md) décrit la structure et les commandes ; ce fichier dit ce qu'il faut vérifier, et pourquoi.

## 0. Règles qui ne changent pas

- **Accord de Dylan avant chaque mise en ligne.** Un accord vaut pour la mise en ligne demandée, pas pour les suivantes.
  La fonction Supabase compte comme une mise en ligne : la nommer dans la question.
- **Aperçu avant production** : Dylan regarde l'aperçu (§ 5), puis dit « publie » / « mets en ligne ».
- Le site est **gelé** depuis le 16 décembre 2026 : ne rien changer, restyler ou « améliorer » sans demande explicite.
- Jamais de faux contenu : pas de témoignage, chiffre, client ou capture inventés. Un fait affiché doit être vérifiable.

## 1. Partir de la bonne base

```sh
git fetch origin
git switch -c <sujet> origin/main     # toujours depuis origin/main : c'est la production
```

- `origin/main` est exactement ce qui est en ligne (Cloudflare Pages construit chaque push sur `main`).
- Une branche locale `main` peut contenir des commits **jamais validés** (par exemple, le 19/12, trois commits sur le
  bouton du chat). Ne pas partir de là, ne pas les pousser par accident : `git log --oneline origin/main..HEAD` ne doit
  montrer que votre travail.

## 2. Où vit chaque chose (et ce qu'il faut changer ensemble)

| Ce qui change | Fichiers à modifier ensemble |
|---|---|
| Un prix | `content/data.mjs` **et** `pricing.json`, puis les mentions écrites à la main (§ 3), puis `npm run build:knowledge` |
| Un texte | `content/fr.mjs` **et** `content/en.mjs` (et `content/mg.mjs`, brouillon non publié, à garder aligné) |
| Ce que sait l'assistant | `knowledge/*.md`, sections `## fr` **et** `## en`, puis `npm run build:knowledge` et redéploiement de la fonction |
| Une image | `assets/` + sa provenance dans [ASSETS.md](ASSETS.md) |
| Le logo, le favicon, les icônes d'app | `public/brand/mark.svg` puis `node scripts/icons.mjs` (régénère `public/favicon.svg`, `public/favicon.ico`, `assets/favicon-48/96.png`, `assets/icon-180/192/512.png`) |
| Les images de partage | `node scripts/og-images.mjs` |
| Les dates du sitemap et des données structurées | `npm run build:updated` avant chaque mise en ligne (régénère `content/updated.json` depuis l’historique git : dernière vraie modification de chaque page) |
| `/llms.txt` (résumé du site pour les assistants IA) | rien : généré au build par `app/llms.txt/route.js` depuis `content/` et les prix de `content/data.mjs` |

Les pages (`components/views/`) ne contiennent aucun texte en dur : si un texte n'est pas dans `content/`, chercher avant
d'en ajouter un.

## 3. Changement de prix : la liste complète

Le prix affiché est calculé, mais il est aussi **recopié à la main** dans des phrases. Le 19/12, en passant le guide
de 8 € à 7 €, quatre phrases du site et deux de l'assistant portaient encore l'ancien prix. La version anglaise de
l'assistant affichait même « 9 EUR », un prix oublié depuis le 15/12.

1. `content/data.mjs` (prix affiché, `was` = prix barré) et `pricing.json` (`catalogue.products` / `catalogue.offers`).
2. Chercher l'ancien montant partout, **avec les espaces insécables** (U+00A0 et U+202F) que `grep "8 €"` ne trouve pas :

   ```sh
   python3 - <<'EOF'
   import re, pathlib
   old = '8'   # ancien montant en euros
   pat = re.compile(rf'(?<![\d.,]){old}[\s\u00a0\u202f]?€|€[\s\u00a0\u202f]?{old}(?!\d)|{old}\s?EUR')
   for p in pathlib.Path('.').rglob('*'):
       if p.suffix in {'.mjs','.js','.jsx','.md','.json','.ts'} and not {'node_modules','dist','.next'} & set(p.parts):
           for i, l in enumerate(p.read_text(encoding='utf-8', errors='ignore').splitlines(), 1):
               if pat.search(l): print(f'{p}:{i}: {l[:160]}')
   EOF
   ```

   Une fois tout corrigé, seul ce fichier doit sortir (il cite l'exemple). Chercher aussi l'ancien montant en ariary
   (par exemple `40[\s\u00a0\u202f]000`).
3. `knowledge/*.md` : corriger **les deux langues**, puis `npm run build:knowledge`.
4. Les ariary : le site arrondit au millier (`arFromEur` dans `content/data.mjs`), la base de l'assistant aussi
   (`scripts/build-knowledge.mjs`). Les deux doivent donner le même montant (7 € → 35 000 Ar).
5. Tests qui contiennent le prix : `tests/assistant.test.mjs`, `tests/e2e/site.spec.mjs`. Les mettre à jour, ne pas
   les supprimer.
6. Ce qui vit hors du dépôt et montre le prix : posts LinkedIn préparés, captures d'écran, PDF envoyés. Les refaire.

## 4. Contrôles locaux (tous, à chaque fois)

```sh
npm run build:updated             # après le dernier commit de contenu, puis committer content/updated.json
npm run build && npm test          # même commande que Cloudflare : si elle échoue, la production ne bouge pas
npx playwright test                # 28 parcours : pages fr/en sans erreur ni débordement, commande, devis, langue
```

Puis, dans `dist/` (ce qui sera réellement publié) :

- l'ancienne valeur n'apparaît plus (même recherche qu'au § 3, sur `dist/**/*.html`) ;
- la nouvelle apparaît sur les pages concernées, **en français et en anglais** ;
- coup d'œil à 390 px et 1440 px, clair et sombre, sur les pages touchées (pas de débordement, pas d'image cassée).

## 5. Aperçu pour Dylan

Projet Cloudflare Pages séparé `portfolio-refonte`, en `noindex`. Les adresses sslip.io/nip.io ne marchent pas sur le
réseau de Dylan : toujours donner l'URL `pages.dev`.

```sh
P=$(mktemp -d)/preview && cp -r dist "$P"
# ajouter « X-Robots-Tag: noindex, nofollow » dans le bloc /* existant de $P/_headers
npx wrangler@4 pages deploy "$P" --project-name portfolio-refonte --branch preview
```

Donner l'URL à hash (`https://<hash>.portfolio-refonte.pages.dev`) et vérifier qu'elle affiche bien le changement.
Sur l'aperçu, les formulaires et l'assistant ne répondent pas (Supabase n'accepte que les origines de production) :
c'est normal, ils basculent vers WhatsApp.

## 6. Mise en ligne (après le « go » de Dylan), dans cet ordre

1. Migration de base, seulement s'il y en a une : `supabase db push --remote --yes`.
2. **Fonction de l'assistant**, si `knowledge/`, `pricing.json` ou `supabase/functions/` ont changé :

   ```sh
   npm run build:knowledge
   supabase functions list --project-ref ubocmvvgozuzmigwjoga      # version et date de la fonction en ligne
   git log --format='%h %ad %s' -- supabase/functions/portfolio-api  # tout commit de code après cette date partira aussi
   supabase functions deploy portfolio-api --project-ref ubocmvvgozuzmigwjoga --yes
   ```

   `--project-ref` est nécessaire (le dépôt n'est pas forcément lié). `--yes` exige l'accord explicite de Dylan : la CLI
   refuse sinon en mode agent. `verify_jwt` reste à `false` grâce à `supabase/config.jsonc`.
3. Le site : `git push origin <branche>:main` (avance rapide depuis `origin/main`, rien d'autre).

## 7. Contrôles après mise en ligne

- Cloudflare reconstruit en 1 à 2 minutes. Relire les pages publiques touchées jusqu'à voir la nouvelle valeur, en
  français et en anglais, et plus aucune trace de l'ancienne.
- **Interroger l'assistant** sur ce qui a changé, dans les deux langues :

  ```sh
  curl -s https://ubocmvvgozuzmigwjoga.supabase.co/functions/v1/portfolio-api \
    -H 'Content-Type: application/json' -H 'Origin: https://dylanrakotonarivo.com' \
    -d '{"action":"chat","question":"How much is the free domain name guide?","history":[],"locale":"en"}'
  ```

  C'est ce contrôle qui a trouvé le « 9 EUR » anglais le 19/12 : les tests locaux ne le voyaient pas.
- Icônes : un téléphone garde l'ancienne icône en cache ; sur iPhone il faut retirer puis rajouter le raccourci.

## 8. Retour arrière

- Site : `git revert <commit> && git push origin HEAD:main` (Cloudflare republie la version précédente).
- Fonction : revenir au commit précédent dans une copie de travail, `npm run build:knowledge`, redéployer (§ 6.2).

## 9. Pièges déjà rencontrés

- Espaces insécables avant `€`, `:`, `;`, `?`, `!` dans les textes français : une recherche avec une espace normale
  ne trouve rien. Toujours chercher avec `[\s\u00a0\u202f]`.
- Base de l'assistant à jour en français mais pas en anglais : corriger et tester les deux.
- Montants en ariary calculés différemment entre le site et l'assistant (34 860 Ar contre 35 000 Ar) : un seul
  arrondi, au millier.
- Commits locaux non validés sur `main` : partir de `origin/main`.
- LightningCSS supprime `backdrop-filter` s'il précède `-webkit-backdrop-filter` : garder la version préfixée en premier.
- Le malgache (`mg`) est un brouillon automatique, non publié (`DRAFT_LOCALES`) : le garder aligné sans le publier.
- Logo : une version simplifiée du D pour 16 px a été essayée ; elle se lit comme un O. Le favicon est le logo lui-même.

## 10. Journal des mises en ligne

Ajouter une ligne par mise en ligne : date, commit, ce qui a changé, contrôles faits après.

- 2026-12-19 : guide « Serveur VPS gratuit » (7 €, 14 pages) et pack domaine + serveur (12 € au lieu de 14 €), fiche domaine corrigée (carte demandée par le fournisseur). Fournisseur du serveur jamais nommé sur le site. Contrôles : 53 tests, 28 e2e, commande du pack, pages à 390 px, aucune occurrence « oracle » dans dist.
- 2026-12-19 : `41081f4` favicon et icônes d’app tirés du logo, MAINTENANCE.md. Contrôles : favicon et icône 180 en ligne identiques au dépôt.
- 2026-12-19 : `2fb145e` guide à 7 € (35 000 Ar) ; `7595663` assistant (anglais « 9 EUR » corrigé, ariary arrondis
  comme le site), fonction redéployée. Contrôles : pages fr/en sans ancien prix, assistant 7 € en fr et en.
- 2026-12-21 : `5ef1b88` image de partage au branding actuel (fr, en). Contrôles : og-site.jpg et og-site-en.jpg en 200.
- 2026-12-21 : `ea2f57b` nom accessible du logo du pied de page (PageSpeed mobile « Links must have discernible text ») ;
  `7799650` favicons PNG 48 et 96 + `/favicon.ico` (Google Search affichait encore l'ancien favicon : page d'accueil
  explorée le 19/12 avant le nouveau logo ; indexation redemandée dans la Search Console le 21/12). Contrôles : axe
  link-name 0 sur 74 pages à 390 px, 53 tests, 28 e2e, favicon.ico et PNG en 200, aria-label fr et en en ligne.
- 2026-12-24 : `c18feee`, `b50ca69` assistant : le fournisseur, les étapes, les règles et les réglages d’un guide ne sont
  jamais nommés, confirmés ni expliqués (réponse fixe sans le modèle, et toute réponse qui nommerait le fournisseur est
  remplacée) ; guides « envoyés en PDF par e-mail », plus « à télécharger ». Couverture du PDF domaine sans Northwest
  (le site ne le montrait déjà pas). Fonction redéployée. Contrôles : 57 tests, 55 questions à l’assistant en ligne
  (fr, en, injections, suites de conversation), aucun nom de fournisseur, prix et commande inchangés.
- 2026-12-26 : guide gratuit « Générer une vidéo publicitaire avec l’IA » (0 €, 12 € barré, e-mail seul : parcours de commande sans paiement), mis en avant (bandeau « Nouveau · gratuit », vitrine de la boutique) ; « Créer des vidéos marketing pro avec Claude » passe de 19 € à 9 € (règle : aucun guide au-dessus de 15 €). Fonction de l’assistant redéployée. Contrôles : 57 tests, 28 e2e, commande gratuite testée, pages à 390 et 1440 px.
- 2026-12-26 : l’assistant connaît « Créer des vidéos marketing pro avec Claude » (9 €, absent de sa base depuis sa mise en vente) : `src/catalogue.mjs`, `pricing.json`, `locales/en.json`, fonction redéployée. Contrôle : question posée en français et en anglais.
- 2026-12-27 : `daca7d8`, `3a8b45c` correctifs GEO (audit 50/100) : `/llms.txt` généré depuis le contenu, graphe JSON-LD relié sur chaque page (personne, activité, site, page datée), `brand` et `seller` des produits, prix « dès » des services, dates réelles du sitemap (`npm run build:updated`), phrase d’identité dans le hero (nom, métier, Antananarivo). Contrôles : 74 pages JSON-LD sans référence cassée, 57 tests, 28 e2e, hero à 390 et 1440 px en fr et en, llms.txt et sitemap en ligne.
