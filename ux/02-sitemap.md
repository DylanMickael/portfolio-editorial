# Sitemap v4 : pages, sections, contenu, composants, médias

Comment lire ce document :
- chaque section porte un identifiant (ex. `H3`) ;
- son texte complet se trouve sous le même identifiant dans [03-contenu](03-contenu.md) ;
- les composants `DS..` existent déjà dans le design system, les `NV..` sont à créer (détail dans [04-composants](04-composants.md)) ;
- les médias `M..` sont décrits dans [05-medias](05-medias.md).

Règle de rythme, différente de Lemuria :
- **une preuve réelle par écran** (photo, capture, nom de client), jamais un faux écran ;
- les fonds nuit sont réservés à deux moments par page au maximum : l'aiguilleur et l'appel final ;
- le grand mot de clôture n'apparaît que sur l'accueil.

## Arborescence

```
/                                   Accueil
├── services/                       Hub services (aiguilleur + 4 services)
│   ├── site-web/                   Service : Sites web
│   ├── application-metier/         Service : Applications métier
│   ├── automatisation-ia/          Service : Automatisations et IA
│   └── accompagnement/             Service : Accompagnement
├── boutique/                       Hub boutique (3 rayons, filtres)
│   ├── formations/                 Rayon Formations
│   ├── guides/                     Rayon Guides
│   ├── automatisations/            Rayon Automatisations
│   ├── site-claude/  agents-ia/  pitch-presentation/          Fiches formation
│   ├── nom-de-domaine-gratuit/                                Fiche guide
│   └── relance-factures/ prospects-crm/ rendez-vous-rappels/ onboarding-client/
│       devis-pdf/ publication-reseaux/ support-email-ia/ avis-google/   Fiches automatisation
├── realisations/                   Hub réalisations
│   └── miel/  jk/  gazela/  ades/  Études de cas
├── a-propos/                       À propos
├── contact/                        Contact et devis
├── commande/                       Paiement d'une commande (noindex, page à états)
│   └── suivi/                      Suivi par référence (phase v4.2, noindex)
├── paiement/                       Comment payer
├── questions/                      Centre d'aide (FAQ)
├── mentions-legales/  cgv/  confidentialite/  accessibilite/
└── 404
```
Le même arbre existe sous `/en/` et `/mg/`. Total : 39 pages par langue, plus le suivi en v4.2.

Évolution depuis la v3 :
- **ajout** des 3 pages de rayon et de `commande/suivi/` (v4.2) ;
- le menu principal passe à 4 entrées avec un sous-menu boutique (NV24) ;
- **retrait** de l'accueil : marquee de mots, manifeste, split sticky à six offres, galerie épinglée, onglets « avant/après », réglages et journal.

## Éléments globaux (toutes les pages)

| ID | Élément | Contenu | Composant |
|---|---|---|---|
| G1 | En-tête | Logo · Services · Boutique ▾ (Formations, Guides, Automatisations) · Réalisations · À propos · langue · thème · **Demander un devis** | DS01 + NV24 |
| G2 | Bandeau langue suggérée | Affiché une fois si le navigateur préfère une autre langue | NV25 |
| G3 | Assistant | Bouton bot « Une question ? », suggestions selon la page | DS31 |
| G4 | Footer | Baseline · Services · Boutique · Découvrir · Contact (e-mail, WhatsApp, horaires UTC+3) · moyens de paiement · légal · langue | DS21 + NV11 |

---

## Accueil `/`
Intention SEO : « développeur web Madagascar », « création site web Antananarivo ». But : orienter chaque visiteur vers son chemin en moins de 10 secondes.

| ID | Section | Objectif | Composant | Média |
|---|---|---|---|---|
| H1 | **Hero portrait** : titre, sous-titre, 2 CTA (devis, boutique), photo de Dylan au travail, badge « Disponible en janvier », ligne de preuves (3 sites · 8 distinctions · FR/EN/MG) | Dire qui, quoi, pour qui ; montrer une vraie personne | NV01 + DS05 + NV09 | M01 dylan-at-work |
| H2 | **Bande clients** : « Ils m'ont confié leur projet » : MIEL, JK Glow, Gazela, ADES, Tao Fy, Habaka | Preuve sociale immédiate | NV02 (statique, noms ou logos) | M20–M25 logos (à obtenir) |
| H3 | **Aiguilleur** « Que cherchez-vous ? » : 3 grandes cartes (Un projet sur mesure / Une solution prête à l'emploi / Former mon équipe), chacune avec une phrase, 3 exemples et un lien | Séparer les trois parcours | NV03 (bento, fond nuit) | M02 capture site, M30 couverture produit, M03 voice |
| H4 | **Services** : 4 cartes illustrées (titre, promesse, visuel), sans prix | Mener vers les pages services | NV04 | M04–M07 captures |
| H5 | **Réalisation à la une** : MIEL en mockup navigateur + téléphone, contexte en 3 lignes, lien vers l'étude, puis 3 vignettes (JK, Gazela, ADES) | Montrer un vrai projet | NV05 + NV06 | M04 miel-desktop, M08 miel-mobile, vignettes |
| H6 | **Boutique** : « Prêt à l'emploi, livré par e-mail », 4 cartes produit (guide, 2 automatisations, 1 formation), sans prix, lien vers la boutique | Faire découvrir les produits | NV07 | M30–M33 couvertures |
| H7 | **Comment ça se passe** : onglets « Projet sur mesure » / « Achat en boutique », chacun en 4 étapes sur une timeline verticale | Rassurer sur le processus et le paiement | DS12 + NV08 | — |
| H8 | **Qui travaille avec vous** : photo, 3 phrases, 3 compteurs, carrousel de 5 photos d'événements | Incarner, prouver | NV01 (variante) + NV09 + NV10 | M09 profil-dylan, M10–M14 événements |
| H9 | **Témoignages** (masqué tant qu'il n'y en a pas) | Preuve sociale | NV21 | M26 photos clients |
| H10 | **Payer simplement** : moyens de paiement + 3 garanties (facture, remboursement, aucun code secret demandé) | Lever le frein du paiement | NV11 + DS16 | M27 logos paiement |
| H11 | **FAQ courte** (5 questions) | Lever les objections | DS19 | — |
| H12 | **Double appel final** : « Un projet ? » (devis) / « Besoin de quelque chose tout de suite ? » (boutique), avec le grand mot « Dylan » | Conversion | NV12 + DS20 | — |

## Hub Services `/services/`
Intention : « agence web Madagascar prix ». But : choisir un service et comprendre le prix de départ.

| ID | Section | Objectif | Composant | Média |
|---|---|---|---|---|
| SV1 | En-tête : fil, titre, sous-titre, CTA devis | Cadrer | DS32 | — |
| SV2 | 4 services en liste éditoriale : « dès X € » en grand, nom, promesse (seule page avec un prix par service) | Comparer | DS16 + NV09 | — |
| SV3 | « Pas sûr du service ? » : 3 situations qui renvoient au bon service ou à l'accompagnement | Aider à choisir | NV13 | — |
| SV4 | Méthode en 4 étapes (votre part / vous recevez) | Rassurer | NV08 | — |
| SV5 | Alternative boutique : « Un besoin courant ? Une automatisation prête coûte souvent moins cher » | Prix plancher | DS18 | — |
| SV6 | FAQ « Travailler ensemble » | Objections | DS19 | — |
| SV7 | Appel final | Conversion | NV12 | — |

## Page service (gabarit × 4) `/services/<slug>/`
Intention : « création site web Madagascar », « application de gestion sur mesure », « automatisation n8n Madagascar », « conseil transformation numérique ».

| ID | Section | Objectif | Composant | Média |
|---|---|---|---|---|
| S1 | En-tête : fil, promesse (H1), sous-titre, CTA devis + « Voir les formules », mockup à droite | Cadrer | DS32 + NV05 | capture du service |
| S2 | « Vous vous reconnaissez ? » : 3 problèmes avec icônes | Identification | NV13 | icônes Lucide |
| S3 | « Ce que vous recevez » : 4 tuiles bento avec mini-visuel | Valeur | NV03 (variante claire) | recadrages de captures |
| S4 | Réalisation liée : une rangée avec image, contexte et lien | Preuve | NV06 | capture du projet |
| S5 | Formules : 3 colonnes, prix en € avec Ar dessous, formule centrale mise en avant | Prix | DS17 | — |
| S6 | Comparer les formules : tableau des inclusions | Décision | NV14 | — |
| S7 | Déroulé et délais types | Processus | NV08 | — |
| S8 | « Facturé à part » : hébergement, domaine, abonnements, déplacement | Transparence | DS14 (lignes) | — |
| S9 | Moins cher : 2 ou 3 produits de la boutique liés au service | Alternative | NV07 | couvertures |
| S10 | FAQ du service | Objections | DS19 | — |
| S11 | Appel final | Conversion | NV12 | — |

## Hub Boutique `/boutique/`
Intention : « guide nom de domaine gratuit », « template n8n ». But : trouver un produit en deux clics.

| ID | Section | Objectif | Composant | Média |
|---|---|---|---|---|
| B1 | En-tête : titre, sous-titre, recherche + filtres (type, besoin) | Trouver | DS32 + NV15 | — |
| B2 | Produit à la une (guide à 9 €) : grande carte horizontale | Porte d'entrée pas chère | NV07 (variante large) | M30 |
| B3 | Rayon Formations : 3 cartes, lien vers le rayon | Parcourir | NV07 | M33 a–c |
| B4 | Rayon Guides | Parcourir | NV07 | M30 |
| B5 | Rayon Automatisations : 8 cartes filtrables par besoin | Parcourir | NV07 + NV15 | M31 a–h |
| B6 | Comment acheter : 3 étapes et moyens de paiement | Rassurer | NV08 (horizontal) + NV11 | M27 |
| B7 | Garanties : livraison 24 h ouvrées, remboursement, facture | Rassurer | DS16 | — |
| B8 | FAQ boutique | Objections | DS19 | — |

## Rayon `/boutique/<rayon>/` (× 3)
| ID | Section | Composant |
|---|---|---|
| BC1 | En-tête du rayon : titre, phrase, nombre de produits | DS32 |
| BC2 | Grille de produits (+ filtres par besoin pour les automatisations) | NV07 + NV15 |
| BC3 | Spécifique : Formations → « Le même contenu, trois formules » (DS17) ; Automatisations → « Modèle seul ou clé en main ? » (NV14) ; Guides → « Bientôt » (liste d'attente par e-mail, phase 3) | DS17 / NV14 |
| BC4 | FAQ du rayon | DS19 |

## Fiche guide ou automatisation `/boutique/<slug>/`
Intention : le nom du problème (« relance automatique factures impayées »).

| ID | Section | Objectif | Composant | Média |
|---|---|---|---|---|
| P1 | Galerie : couverture + 3 aperçus (pages PDF ou captures du workflow n8n) avec vignettes et visionneuse | Montrer le vrai produit | NV16 | M30 / M31 + aperçus |
| P2 | Titre, type, résumé en 1 phrase, 3 puces « Vous obtenez » | Valeur | DS26 + DS24 | — |
| P3 | Encadré d'achat collant : formules (modèle seul / clé en main), prix € et Ar, bouton, livraison, moyens de paiement, ligne remboursement ; barre collante sur mobile | Conversion | DS23 + NV17 + NV11 | — |
| P4 | Problème → résultat (2 colonnes) | Identification | DS16 | — |
| P5 | Comment ça fonctionne : étapes du flux, ou sommaire du guide | Concret | DS24 | capture workflow |
| P6 | Pour qui / pas pour qui | Qualifier | NV27 | — |
| P7 | Outils et prérequis (tags) | Transparence | DS04 | — |
| P8 | Auteur | Confiance | DS25 | M09 |
| P9 | FAQ du produit | Objections | DS19 | — |
| P10 | Produits liés | Panier moyen | NV07 | — |

## Fiche formation `/boutique/<formation>/`
| ID | Section | Objectif | Composant | Média |
|---|---|---|---|---|
| F1 | Galerie : photo de session + couverture du cours + 2 pages types | Montrer | NV16 | M03 voice, M33, aperçus |
| F2 | Titre, durée, format, promesse, résultat à la fin | Valeur | DS26 | — |
| F3 | Encadré d'inscription : choix de la formule (Cours / Groupe / Accompagnement), sessions datées ou « date à fixer », bouton adapté (Acheter / Demander une date) | Conversion | DS23 + NV18 + NV17 | — |
| F4 | Vous saurez : 3 acquis | Valeur | DS24 | — |
| F5 | Programme : modules en accordéon | Concret | DS19 (variante) | — |
| F6 | Pour qui / prérequis / à apporter | Qualifier | NV27 | — |
| F7 | Les 3 formules comparées | Décision | DS17 | — |
| F8 | Le formateur : photo, 2 phrases, prises de parole | Confiance | DS25 (grand) | M03, M10 |
| F9 | FAQ formation | Objections | DS19 | — |

## Hub Réalisations `/realisations/`
| ID | Section | Composant | Média |
|---|---|---|---|
| R1 | En-tête, filtres (Sites / Applications et IA) | DS32 + NV15 | — |
| R2 | 4 projets en rangées alternées : mockup navigateur + téléphone, secteur, besoin, outils, lien | NV06 + NV05 | M04–M08, M15–M19 |
| R3 | Distinctions techniques en carrousel (Haj'aina, LOVA, SIGNALER-O…) : « Projets de concours » | NV10 | M11–M14, hajaina, lova |
| R4 | Appel final | NV12 | — |

## Étude de cas `/realisations/<slug>/`
| ID | Section | Composant | Média |
|---|---|---|---|
| RC1 | En-tête : logo ou nom, secteur, titre « ce qui a été fait », bouton « Voir le site » | DS32 | logo M20–M23 |
| RC2 | Grand mockup navigateur (ou vidéo de défilement en boucle) | NV05 / NV26 | M04 / vidéo M40 |
| RC3 | Fiche projet : client, rôle, période, outils (lignes) | DS14 | — |
| RC4 | Récit : contexte → besoin → réponse → ce qui a été livré (4 blocs révélés au scroll) | NV06 (sticky scroll reveal) | recadrages |
| RC5 | Galerie : desktop, mobile, page entière défilable | NV16 + NV05 | M08, long-page |
| RC6 | Témoignage du client (si disponible) | NV21 | M26 |
| RC7 | Service lié + projet suivant | DS18 | — |

## À propos `/a-propos/`
| ID | Section | Composant | Média |
|---|---|---|---|
| A1 | Hero portrait : nom, rôle, phrase, photo | NV01 (variante) | M09 / portrait pro à venir |
| A2 | Histoire : 3 paragraphes courts, l'un qui s'allume au scroll | DS09 | M15 soutenance |
| A3 | Chiffres | NV09 | — |
| A4 | Parcours : timeline des expériences | NV08 | — |
| A5 | Distinctions : grille de 8 cartes, photo en dépliant | NV23 | M10–M14, hajaina, lova |
| A6 | Prises de parole et engagement (Artceni, Volamena, Alliance française, slam) | NV10 | M03, M11 |
| A7 | Outils et compétences : tags groupés | DS04 | — |
| A8 | Appel final | NV12 | — |

## Contact `/contact/`
| ID | Section | Composant |
|---|---|---|
| C1 | En-tête : titre, sous-titre | DS32 |
| C2 | Deux voies en cartes : « Écrire maintenant » (WhatsApp, e-mail, copier) / « Demander un devis » (ancre) | NV12 |
| C3 | Formulaire de devis en 3 étapes : besoin, contexte, coordonnées, avec récap latéral | NV20 + DS27 + DS28 |
| C4 | Ce qui se passe ensuite (3 étapes) | NV08 |
| C5 | Horaires (UTC+3), langues | DS16 |

## Commande `/commande/` (noindex)
| ID | État | Composant |
|---|---|---|
| K0 | Vide : « Que souhaitez-vous commander ? » + commande en cours à reprendre | DS18 |
| K1 | Coordonnées : formulaire + récap avec la couverture du produit | DS27 + DS23 |
| K2 | Moyen de paiement (cartes radio avec logos) + cases + bouton « Commander, X à payer » | NV19 |
| K3 | Référence + montant + numéro (copier) + instructions + preuve WhatsApp | DS29 + DS14 |
| K4 | Merci : ce qui se passe ensuite, délai calculé (« au plus tard mardi 12 h ») | DS30 + NV08 |

## Paiement `/paiement/`
| ID | Section | Composant |
|---|---|---|
| Y1 | En-tête + bouton « Envoyer ma preuve » | DS32 |
| Y2 | 4 étapes | NV08 |
| Y3 | Moyens de paiement en cartes (Madagascar / étranger) avec numéros à copier | NV19 (lecture seule) + DS29 |
| Y4 | Sécurité : nom affiché lors du transfert, aucun code secret demandé, vérification sur le relevé | DS16 |
| Y5 | FAQ paiement | DS19 |

## Questions `/questions/`
| ID | Section | Composant |
|---|---|---|
| Q1 | Recherche + catégories | NV15 |
| Q2 | 4 groupes de FAQ | DS19 |
| Q3 | « Pas trouvé ? » : assistant, WhatsApp | NV12 |

## Légal (× 4)
| ID | Section | Composant |
|---|---|---|
| L1 | Titre + date de mise à jour | DS32 |
| L2 | Sommaire latéral collant + prose | NV22 + DS26 |

## 404
| ID | Section | Composant |
|---|---|---|
| N1 | « 404 » en grand + phrase + accueil + 4 liens + recherche | DS20 (variante claire) + NV15 |
