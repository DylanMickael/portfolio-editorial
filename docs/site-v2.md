# Site v2, refonte complète

Branche `feat/site-v2`. Décision du propriétaire : tout refaire de zéro, contenu et design. Rien de la passe « Hostinger » n'est repris. Ce document fixe le cadrage ; le code l'applique.

## 1. Positionnement

**Promesse** : des sites, des outils et des automatisations qui font gagner du temps aux petites entreprises et associations de Madagascar, par un ingénieur logiciel qui reste jusqu'à ce que l'équipe s'en serve.

**Preuves réelles utilisables** (aucune autre) : trois sites clients en ligne (MIEL, JK Glow, Association Gazela), un système d'agents IA en service chez ADES (mémoire de master noté 19/20), huit distinctions dont quatre premières places, huit automatisations n8n à prix fixe, un guide à 9 €. Pas de témoignage, pas de logo client inventé, pas de chiffre de résultat.

**Ton** : « je », direct, concret, phrases courtes. Un seul trait d'humour possible par page, jamais en titre. Pas de troisième personne.

## 2. Publics et chemins

| Public | Besoin | Chemin principal |
|---|---|---|
| PME malgaches | être trouvées, arrêter la double saisie | Accueil, Services, Devis |
| Associations | faire connaître leurs actions, recruter des soutiens | Réalisations (Gazela), Site web, Devis |
| Clients à l'étranger | travailler à distance, payer simplement | Services, Paiement (Taptap Send, virement) |
| Apprenants et indépendants | monter en compétence, produit à petit prix | Formations, Guides, Commande |

## 3. Plan du site

URLs conservées à l'identique (l'assistant et le référencement les citent) ; deux familles ajoutées.

- `/` Accueil
- `/services/` hub, puis `/services/site-web/`, `/services/application-metier/`, `/services/automatisation-ia/`, `/services/accompagnement/`
- `/automatisations/` hub filtrable, puis `/automatisations/<slug>/` x 8
- `/guides/` (nouveau), `/guides/nom-de-domaine-gratuit/` (nouveau), guide vidéo annoncé sur le hub (statut « bientôt », sans prix)
- `/formations/` hub, puis `/formations/<slug>/` x 3 (nouveau : site-claude, agents-ia, pitch-presentation)
- `/realisations/` hub, puis `/realisations/<id>/` x 4 (miel, jk, gazela, ades)
- `/a-propos/`, `/questions/`, `/contact/` (devis), `/commande/`, `/paiement/`, `/404.html`
- Pas de pages légales dans le site actuel : aucune n'est créée (voir questions au propriétaire).
- `_redirects` : `/formation` vers `/formations/` conservé.

## 4. Wireframes (ordre des sections)

**Accueil** : 1) hero : titre, deux phrases, deux boutons, puis bande de captures réelles défilante au doigt ; 2) trois preuves chiffrées sourcées ; 3) « Ce dont vous avez besoin » : cinq services ; 4) prêt à l'emploi : trois automatisations en vedette + guide ; 5) réalisations (4) ; 6) méthode en 4 étapes ; 7) à propos court avec photo ; 8) FAQ (4 questions) ; 9) appel final.

**Hub service** : titre + prix de départ, cartes par service avec « pour qui » et prix, aide au choix, FAQ, appel.
**Page service** : hero (promesse, lead, bouton), « Vous vous reconnaissez ? » (3), ce que vous recevez (4), formules et prix (3), réalisations liées, FAQ, service suivant, appel.
**Hub automatisations** : titre, filtres Métier et Outil, grille de 8 cartes (problème, résultat, deux prix), « besoin absent de la liste ? ».
**Page automatisation** : hero (résultat, prix dès), deux formules, avant/après, flux étape par étape, en pratique (pour qui, outils, livré), FAQ, autres modèles.
**Guides** : hub (guide disponible, guide à venir), page détail (résultat, plan en 5 parties, pour qui, achat, FAQ).
**Formations** : hub (3 formations, 3 formules, guide), page détail (acquis, modules, durée, formules, FAQ).
**Réalisations** : hub (grandes cartes), étude (faits, besoin, réponse, captures desktop et mobile, suivante).
**À propos** : portrait, parcours en une phrase, expérience (chronologie réelle), distinctions, photos, appel.
**Questions** : groupes de questions repliables, lien vers l'assistant.
**Contact/devis** : un seul écran de formulaire (besoin, message, nom, e-mail) ; détails facultatifs repliés ; adresse e-mail visible.
**Commande** : choix du produit si absent ; sinon récapitulatif, formule, formulaire court, puis référence CMD- et moyens de paiement.
**Paiement** : quatre étapes, Madagascar, étranger, questions.

## 5. Système de design

**Concept** : « affiche ». Une grotesque grasse et serrée, du papier gris clair, de l'encre noire, et l'orange du logo « D » utilisé en aplats pleine largeur (bandes d'offre et d'appel final) et pour les boutons. Le point mémorable est la bande de captures réelles sous le titre d'accueil, avec le portrait sur un aplat orange : le travail et la personne se voient avant d'être décrits. Le « D » du logo, grand et à 8 % d'opacité, signe le bandeau final.

**Pourquoi ces choix** : DESIGN.md (ancien) rejetait le vert, Bodoni et le cobalt, et gardait l'orange : l'orange reste, le vert est écarté. Le crème + serif + terracotta et le noir + vermillon étant des partis pris par défaut, la page est claire, neutre-froide (#F4F4F1), et l'orange sert de matière (bandes) plutôt que d'accent timide. Les angles droits et les filets de journal de l'ancien site sont remplacés par des rayons nets (22 px cartes, pilules pour les boutons). Ce point est à valider par le propriétaire (voir questions).

**Jetons** (clair / sombre)
- `--paper` #F4F4F1 / #0C0C0D ; `--card` #FFFFFF / #171718 ; `--tile` #E9E9E3 / #121213 ; `--ink` #0E0E0F / #F3F2EE ; `--muted` #585853 / #A6A6A0 ; `--line` #D6D6CE / #2C2C2D
- `--sun` #FF4A12 / #FF5A24 (aplats et boutons, texte noir dessus : contraste 6,6) ; `--band` #0E0E0F / #1B1B1D (méthode, pied de page)
- Logo : `assets/icon-512.png` conservé (D orange sur fond noir). Il tient sur le papier, le noir et l'orange.

**Typographie** : une seule famille, Hanken Grotesk variable (OFL, auto-hébergée, latin). Titres 750 à 800, interlettrage -0,035 à -0,045 em ; texte 400, 17 px, interligne 1,6. Échelle fluide : h1 `clamp(2.6rem, 9.6vw, 4.9rem)`, h2 `clamp(1.85rem, 4.6vw, 3.1rem)`, h3 1,3 rem, texte 1,0625 rem, petit 0,9 rem (jamais sous 12 px). Mesure : 36 em maximum pour le chapeau. Pas de mot isolé en couleur ou en italique dans les titres, pas de libellés en majuscules, pas d'étiquette au-dessus de chaque section.

**Grille** : conteneur 1200 px, marges `clamp(20px, 5vw, 48px)` ; sections espacées de `clamp(64px, 9vw, 120px)` ; cartes en grilles CSS (2, 3, 4 ou 5 colonnes selon la largeur). Navigation en ligne dès 1040 px, panneau plein écran en dessous.
**Rayons** : 99 px boutons et puces, 22 px cartes, 12 px champs et petites tuiles.
**Composants** : bouton orange / contour / noir ; carte audience et service ; carte automatisation (deux prix) ; formule (pack) ; cadre navigateur et cadre téléphone ; étapes numérotées (vraie séquence) ; chronologie ; accordéon `details` ; puce de filtre ; bandeau orange avec le D ; panneau de l'assistant (clair et sombre).
**Mouvement** : une seule séquence d'orchestration à l'arrivée (titre, texte, boutons, preuves, puis captures en cascade) ; survol discret des cartes ; rien d'autre. Tout est coupé avec `prefers-reduced-motion`. Aucune bibliothèque : GSAP et Lenis sont retirés (dépendances supprimées de `package.json`).
**Accessibilité** : focus visible orange, cibles >= 44 px (>= 32 px vérifié par script), contraste AA, `lang` mis à jour, thème clair/sombre mémorisé, ordre du DOM = ordre de lecture.

## 6. Principes de rédaction

1. Chaque page a un seul but et un seul bouton principal.
2. Titre = résultat pour le lecteur ; sous-titre = comment, en une ou deux phrases.
3. Paragraphes de trois lignes maximum, puis liste ou carte.
4. Prix toujours depuis `pricing.json` : euro d'abord, ariary dessous. Aucun prix écrit à la main.
5. Une affirmation, une preuve. Rien qui ne soit dans `knowledge/`, `src/` ou `pricing.json`.
6. Pas de « ce n'est pas X, c'est Y », pas d'énumération de négations, pas de tiret cadratin dans les titres.

## 7. Technique

- Build : `npm run build` (connaissances, puis `scripts/build.mjs`) produit `dist/`. Cloudflare Pages publie `dist` ; la copie `docs/` n'est plus générée (elle n'était qu'une compatibilité de tests ; ce dossier contient désormais la documentation).
- Contenu : `src/*.mjs` (données) et `scripts/pages.mjs` (gabarits). Chaque chaîne est écrite `t('français', 'English')` ; le build écrit `locales/en.json` (clé = chaîne française), lu par `app.js` pour la bascule. `scripts/i18n-check.mjs` vérifie qu'aucune chaîne n'est sans traduction.
- Vérifications : `npm test` (tests de contenu, liens, prix, SEO, contrats), `node scripts/i18n-check.mjs` (0 manquant), `tests/e2e/flows.mjs` (parcours commande, devis et assistant contre une API simulée, avec Playwright, non lancé par `npm test`).
- JS : `app.js` (thème, langue, menu, filtres, formulaires, prix), `chat.js` (assistant, repris, sans canevas décoratif). Contrats API conservés : `portfolio-api`, action `enquiry` (`requestId`, `name`, `email`, `service`, `brief` préfixé `Réf. CMD-XXXXXX`, `phone`, `website` piège, `locale`) et action `chat`.
