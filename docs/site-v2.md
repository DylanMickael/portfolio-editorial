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

**Concept** : « rizière et argile ». Le vert profond des rizières comme surface de marque, un papier gris-vert clair, et l'orange du logo « D » réservé aux actions. Le point mémorable est la bande de captures réelles sous le titre d'accueil : le travail se voit avant d'être décrit.

**Pourquoi pas l'ancien parti pris** : l'ancien site (crème, vermillon, angles droits, filets de journal) est écarté. Ici : rayons contrastés, boutons en pilule, surfaces pleines vertes en alternance avec du papier.

**Jetons** (clair / sombre)
- `--paper` #F1F4EE / #0D1512 ; `--card` #FFFFFF / #16211C ; `--ink` #13201A / #EEF2EC ; `--muted` #55645B / #9DB0A5 ; `--line` #D9E0D6 / #263630
- `--forest` #123D2E / #123D2E (sections de marque) ; `--forest-ink` #F1F4EE ; `--mint` #CFE3D4 (tuiles)
- `--accent` #E8460F (boutons ; texte blanc, contraste 4,6) / #FF6B35 ; `--accent-ink` #FFFFFF / #1A0A04
- Logo : `assets/icon-512.png` conservé (D orange sur fond noir). Il tient sur le vert et sur le papier, donc pas de changement.

**Typographie** : Instrument Serif (titres, grands chiffres, regular) et Hanken Grotesk variable (texte, interface). Deux familles auto-hébergées (OFL), latin. Échelle fluide : h1 `clamp(2.6rem, 9vw, 5.6rem)`, h2 `clamp(2rem, 5vw, 3.4rem)`, h3 1.35rem, texte 1.0625rem/1.6, petit 0.875rem (jamais sous 12 px). Mesure 62 caractères. Pas de mots mis en italique ou en couleur dans les titres, pas de libellés en majuscules, pas d'étiquettes au-dessus de chaque section.

**Grille** : conteneur 1180 px, marges 20 px mobile / 40 px desktop ; sections espacées de `clamp(64px, 10vw, 128px)` ; cartes en grille auto-fit.
**Rayons** : 999 px boutons, 22 px grandes cartes, 14 px champs et petites tuiles.
**Composants** : bouton primaire (orange) / secondaire (contour) / lien ; carte service ; carte prix ; carte automatisation ; cadre navigateur et cadre téléphone ; accordéon `details` ; puce de filtre ; chronologie ; bandeau vert d'appel final ; panneau de chat.
**Mouvement** : un seul moment d'orchestration (entrée du hero et de la bande de captures) ; apparition douce des sections par IntersectionObserver ; tout est coupé avec `prefers-reduced-motion`. Pas de bibliothèque : GSAP et Lenis sont retirés.
**Accessibilité** : focus visible, cibles >= 44 px sur mobile, contraste AA, `lang` mis à jour, thème clair/sombre mémorisé.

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
- JS : `app.js` (thème, langue, menu, filtres, formulaires, prix), `chat.js` (assistant, repris, sans canevas décoratif). Contrats API conservés : `portfolio-api`, action `enquiry` (`requestId`, `name`, `email`, `service`, `brief` préfixé `Réf. CMD-XXXXXX`, `phone`, `website` piège, `locale`) et action `chat`.
