# PRD — dylanrakotonarivo.com, version 4

Date : 15 décembre 2026. Auteur : Claude, pour Dylan Rakotonarivo. Statut : à valider avant tout code.
Documents liés : [02-sitemap](02-sitemap.md) · [03-contenu](03-contenu.md) · [04-composants](04-composants.md) · [05-medias](05-medias.md).

## 1. Pourquoi une v4

La v3 (preview sslip du 15/12) a validé le **style** : design system Lemuria, accent orange, typographie Bricolage/Geist, verre, halos, points. Elle n'a pas validé la **structure** : l'accueil reprend section par section la landing Lemuria, qui vend un logiciel SaaS. Or le site vend autre chose : un expert, des projets sur devis, et des produits à acheter tout de suite.

Diagnostic de la v3 :

| Section v3 (copiée de Lemuria) | Ce qu'elle faisait chez Lemuria | Pourquoi elle ne marche pas ici |
|---|---|---|
| Hero + capture inclinée + carte flottante | Montrer l'interface du produit | Ici, il n'y a pas de produit unique à montrer. La capture de MIEL laisse croire que le site est celui de MIEL. La carte « commande » est un faux écran. |
| Bandeau de mots défilant | Lister les fonctions | Une liste de mots ne prouve rien. On attend plutôt des clients et des logos. |
| Manifeste qui s'allume au scroll | Une phrase de principe | Il passe avant que le visiteur sache ce qu'on vend. |
| Six étapes sticky + panneau de chat | Présenter six agents IA | Six offres de nature différente (devis, achat, formation) sont mises au même niveau. Le faux chat ne montre rien de réel. |
| Galerie horizontale épinglée | Montrer cinq écrans du logiciel | Elle détourne le scroll pour quatre projets sans récit. |
| Onglets « avant / après » | La journée d'une cliente | Exemple inventé, sans rapport avec les sites et les formations. |
| Réglages + journal | Montrer le contrôle des agents | Réutilisés pour expliquer la commande, ce qui n'a rien d'intuitif. |
| Liste « Fait pour Madagascar » | Argument produit | Utile, mais trop haut et sans preuve. |
| Grand mot final | Signature de marque | Le même gimmick se répète en bas de chaque page. |

Sur les pages intérieures :
- Les fiches produit ont une couverture abstraite au lieu d'un aperçu réel.
- Les études de cas n'ont pas de récit (contexte, problème, solution, résultat).
- Les formations n'affichent aucune date.
- Rien n'aide à choisir entre « sur devis » et « acheter maintenant ».

**Objectif v4 :** garder le style, et reconstruire la structure autour des trois façons dont un visiteur achète. Chaque section doit avoir un but mesurable et une preuve réelle.

## 2. Objectifs et mesures

| # | Objectif | Mesure (avec l'outil d'audience sans cookie, phase 2) | Cible à 90 jours |
|---|---|---|---|
| O1 | Obtenir des demandes de devis qualifiées | Formulaires de devis envoyés, part avec un budget renseigné | 8 par mois, 60 % avec budget |
| O2 | Vendre des produits sans intervention | Commandes CMD- payées (guide, automatisations, cours PDF) | 15 par mois |
| O3 | Remplir les formations | Demandes de date pour une formation en groupe ou accompagnée | 3 groupes par trimestre |
| O4 | Inspirer confiance aux clients malgaches comme étrangers | Taux de rebond de l'accueil, clics « Réalisations » | Rebond < 55 % |
| O5 | Réduire les questions répétitives | Questions posées à l'assistant ou sur WhatsApp au sujet du paiement | − 30 % |

Ces cibles sont des propositions, à ajuster avec Dylan.

## 3. Publics

| Persona | Qui | Ce qu'il veut | Ce qui le bloque | Porte d'entrée |
|---|---|---|---|---|
| **P1, la dirigeante de PME** | Gérante d'école, d'hôtel ou de commerce à Antananarivo, entre 5 et 50 personnes | Un site ou un outil qui marche, un prix clair, un interlocuteur fiable | Peur de payer pour rien, jargon, prestataires qui disparaissent | Recherche Google, recommandation, Facebook |
| **P2, l'indépendant pressé** | Freelance, étudiant, petit commerçant | Résoudre un problème précis aujourd'hui pour pas cher (domaine gratuit, relance des factures) | Il n'a pas de carte bancaire et se méfie de l'arnaque | Recherche Google, publication LinkedIn ou Facebook |
| **P3, le responsable d'équipe** | Chef de projet, responsable RH, fondateur | Former son équipe à l'IA, au web ou au pitch | Il lui faut des dates, un programme et un devis pour son entreprise | Recommandation, conférence (Alliance française) |
| **P4, le client de l'étranger** | Diaspora, entreprise française ou belge | Payer depuis l'étranger, être servi en français ou en anglais | Il ne connaît pas Mobile Money et craint pour le paiement | Recherche en anglais, LinkedIn |
| **P5, le partenaire ou recruteur** | Organisateur d'événement, entreprise qui recrute, jury | Vérifier le parcours, les distinctions, les prises de parole | Il ne trouve pas de preuve | LinkedIn, GitHub |

## 4. Parcours clés (ce que le site doit rendre simple)

1. **Devis (P1)** : Accueil, puis « Un projet sur mesure », une page service, une formule, le formulaire de devis prérempli, et l'écran de confirmation avec la référence. Ensuite, réponse par e-mail.
2. **Achat immédiat (P2, P4)** : Accueil ou Google, puis la fiche produit, « Acheter », le paiement (coordonnées, moyen de paiement, cases à cocher), la référence et les instructions, la preuve sur WhatsApp, et la livraison par e-mail.
3. **Formation (P3)** : Accueil, puis « Former mon équipe », une fiche formation, une session ou une formule, puis :
   - formule Cours : paiement ;
   - groupe ou accompagnement : demande de date, réponse, puis paiement.
4. **Payer une commande existante** : lien « Reprendre une commande » ou page Paiement, la référence, puis la preuve.
5. **Vérifier Dylan (P5)** : Accueil, puis À propos (parcours, distinctions, prises de parole), puis LinkedIn ou Contact.

## 5. Exigences fonctionnelles

### 5.1 Navigation et architecture
- F1. Menu principal de quatre entrées au maximum : **Services · Boutique · Réalisations · À propos**, plus le bouton « Demander un devis ». La boutique ouvre un sous-menu à trois rayons (Formations, Guides, Automatisations) avec une ligne de description chacun.
- F2. Un **aiguilleur** à trois chemins (sur devis, prêt à l'emploi, former) apparaît sur l'accueil et sur la page Services.
- F3. La boutique a une page par rayon (`/boutique/formations/`, `/boutique/guides/`, `/boutique/automatisations/`), pour le SEO et la clarté, en plus du hub `/boutique/`.
- F4. Fil d'Ariane sur toutes les pages intérieures. Footer avec le plan du site, les contacts, le légal et la langue.

### 5.2 Services
- F5. Chaque page service présente le problème, ce qui est livré, une réalisation liée, les trois formules (prix de départ en euros en grand, ariary dessous), un tableau comparatif, le déroulé avec les délais types, ce qui est facturé à part, les produits moins chers de la boutique, la FAQ et l'appel à l'action.
- F6. « Choisir cette formule » ouvre le devis prérempli (service et formule), comme en v3.

### 5.3 Boutique (façon Gumroad)
- F7. La fiche produit suit l'anatomie Gumroad/Lemon Squeezy :
  - une galerie d'aperçus réels (couverture, pages types, capture du workflow) ;
  - le résumé, « Ce que vous obtenez », le sommaire ou le fonctionnement ;
  - pour qui, et **pour qui ce n'est pas** ;
  - les prérequis et l'auteur ;
  - un encadré d'achat fixe (desktop) ou une barre d'achat en bas d'écran (mobile) ;
  - la ligne remboursement à côté du bouton, la FAQ et les produits liés.
- F8. Filtres sur le hub : type (formation, guide, automatisation) et besoin (facturation, ventes, rendez-vous, relation client, marketing). Les filtres sont des liens d'ancre et fonctionnent sans JavaScript.
- F9. Formations : liste des **sessions** (date, format, places) quand il y en a, sinon « Date à fixer ensemble ». Choix de la formule (cours seul, groupe, accompagnement).

### 5.4 Commande et paiement (acquis v3, à garder)
- F10. Une seule page `/commande/` à états : coordonnées, puis référence et instructions, puis preuve, puis « merci ». Elle survit au rechargement et se reprend depuis le footer.
- F11. Moyens de paiement en cartes radio avec logo ou nom : MVola, Orange Money, Taptap Send, virement.
- F12. Case CGV, plus case de renonciation à la rétractation pour les produits numériques, non cochées par défaut.
- F13. Si l'API ne répond pas, la commande passe quand même par WhatsApp.
- F14 (phase 2, backend) :
  - e-mail de confirmation à l'acheteur, page de suivi `/commande/suivi/` (référence + e-mail) ;
  - lien de téléchargement signé ;
  - `locale = mg` en base ;
  - notification à Dylan (Resend).

### 5.5 Preuve et confiance
- F15. Les études de cas sont racontées : contexte, besoin, réponse, rôle, période, outils, galerie (desktop, mobile, page entière) et un témoignage **quand il existe**.
- F16. Témoignages : un emplacement prévu, masqué tant qu'aucun témoignage réel n'est recueilli. **Jamais inventés.**
- F17. Les logos clients ne s'affichent qu'avec l'accord du client. À défaut, on met les noms en texte.
- F18. Chiffres : 3 sites clients, 8 distinctions dont 4 premières places, 6 organisations. Le « 19/20 » n'apparaît que dans un paragraphe.

### 5.6 Contact et assistant
- F19. Contact sur deux voies : rapide (WhatsApp, e-mail, prise de rendez-vous 30 min en option, Cal.com) et devis (formulaire en trois étapes avec indicateur d'avancement).
- F20. Assistant IA : bouton avec une **icône bot** (fait le 15/12), suggestions selon la page (prix sur une page service, paiement sur une fiche produit).

### 5.7 Multilingue
- F21. FR à la racine, `/en/`, `/mg/`, avec les mêmes slugs, hreflang, sélecteur sans drapeaux, choix mémorisé. Le malgache est **relu par un natif** avant la mise en ligne.

## 6. Exigences non fonctionnelles
- Performance : LCP < 2,5 s en 4G lente, page d'accueil < 1 Mo, JS < 150 Ko compressé, images WebP/AVIF avec `srcset`.
- Accessibilité WCAG 2.2 AA :
  - focus visible, cibles de 44 px sur mobile ;
  - `prefers-reduced-motion` respecté ;
  - aucun scroll détourné sans alternative.

  La galerie épinglée est donc retirée de l'accueil.
- SEO : une intention par page (voir le sitemap), données structurées Product, Service, Course, Person et BreadcrumbList, sitemap avec alternates.
- Sécurité : CSP, aucun secret côté client, prix recalculés côté serveur en phase 2.
- Règles maison (mémoire Dylan) :
  - **aucun prix sur l'accueil** ; un prix par service sur `/services/`, trois sur chaque page service ;
  - texte court (« trop de texte tue le texte ») ;
  - motion visible dès le premier écran ;
  - jamais d'invention (témoignages, chiffres, logos).

## 7. Hors périmètre v4
- Blog et ressources gratuites : phase 3, aimants à prospects (lead magnets).
- Paiement par carte en ligne (Polar en test) : il sera activé quand le compte sera validé.
- Espace client avec compte : remplacé par la page de suivi par référence.

## 8. Phases
| Phase | Contenu | Dépend de |
|---|---|---|
| **v4.0, structure** | Nouvelle architecture, sections et contenus de ce dossier, avec les médias existants | Validation de ce dossier |
| **v4.1, médias** | Couvertures produits réelles, captures n8n, logos clients, aperçus PDF, vidéos de défilement | Dylan : fichiers et accords |
| **v4.2, backend** | Origine de la preview autorisée, `mg` en base, e-mails acheteur, suivi, notification | Migration Supabase (accord de Dylan) |
| **v4.3, preuve** | Témoignages réels, sessions de formation datées, mesure d'audience | Clients, calendrier |

## 9. Questions ouvertes pour Dylan
1. Des clients acceptent-ils que leur **logo** apparaisse, et de donner **un témoignage** (MIEL, JK Glow, Gazela, ADES) ?
2. Y a-t-il des **dates de sessions** de formation à afficher en janvier et février 2027 ?
3. Veux-tu proposer un **rendez-vous de 30 min réservable** (Cal.com), ou garder WhatsApp et e-mail ?
4. As-tu les **PDF finaux** (guide, cours) pour en tirer les aperçus de pages ?
5. Identité légale : statut, NIF/STAT, adresse à publier ?
6. Les projets AEENI et « Enfants d'aujourd'hui » (`project3`, `project4`) sont-ils à toi, et peut-on les montrer ?
7. Où en est la vidéo Laverta ?
