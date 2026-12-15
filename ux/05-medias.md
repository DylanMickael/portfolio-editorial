# Médias v4 : inventaire et besoins

Inventaire : `assets/` du worktree, soit 62 fichiers, tous repris de l'ancien portfolio. **La v3 en utilise moins de la moitié.** La v4 les place tous.

## A. Ce qu'on a déjà, et où ça va

| ID | Fichier(s) | Contenu | Emplacement v4 |
|---|---|---|---|
| M01 | `dylan-at-work.webp` | Dylan au travail | H1 hero |
| M09 | `profil-dylan.webp`, `portrait.webp`, `portrait-pro.webp` | Portraits | H8, A1, P8/F8 (auteur), og:image Person |
| — | `dylan-avatar.webp` | Avatar | **plus dans le chat** (remplacé par l'icône bot) ; reste pour le bloc auteur compact |
| M03 | `voice.webp` | Prise de parole | H3 carte Formations, F1, F8, A6 |
| M10 | `cyber.webp` | Hackathon cybersécurité | H8 carrousel, A5, R3 |
| M11 | `slam.webp` | Slam (Hermès / Fianarant'Slam) | H8, A5, A6 |
| M12 | `gameload.webp` | Concours / événement tech | A5, R3 |
| M13 | `hajaina.webp`, `lova.webp` | Projets primés | R3, A5 |
| M14 | `news1–3.webp`, `facebook-0/1.webp` | Articles et publications | A5 (preuve presse), A6 |
| M15 | `soutenance*.webp` (4) | Soutenance à l'ENI, jury | A2, H8 carrousel, ADES étude RC5 |
| M04 | `miel-desktop(-720).webp` | Capture MIEL desktop | H5, R2, S1/S4 site-web, RC2 |
| M08 | `miel-mobile.webp`, `miel-page(-720).webp` | MIEL mobile + page entière | H5 (téléphone), RC5 (défilement) |
| M05 | `jk-desktop/mobile/page` | JK Glow | H5 vignette, R2, RC |
| M06 | `gazela-desktop/mobile` | Gazela | H5 vignette, R2, RC |
| M07 | `ades-workbench/terminal/knowledge/mobile` | ADES (données démo) | H4 carte Automatisations, S1 application-metier et automatisation-ia, R2, RC4 (une image par bloc du récit) |
| M16 | `project2/3/4/9.webp` | Anciens projets (AEENI, Enfants d'aujourd'hui…) | **à confirmer avec Dylan** (question 6 du PRD) ; sinon R3 |
| M17 | `og*.jpg` (5) | Images de partage | og:image par page (accueil, études) |
| M18 | `icon-*.png`, `brand/mark.svg` | Icônes | favicon, manifeste |

Recadrages à produire depuis l'existant (sans nouveau tournage) :
- H4 et S3 : 4 vignettes de détail (formulaire MIEL, catalogue JK, carte ADES, terminal ADES) découpées dans les captures desktop.
- H3 : un visuel par carte (miel-desktop, couverture du guide, voice).

## B. Ce qui manque (à créer ou à obtenir)

| ID | Besoin | Pour | Qui | Comment |
|---|---|---|---|---|
| M20–M25 | Logos clients (MIEL, JK Glow, Gazela, ADES, Tao Fy, Habaka) en SVG ou PNG transparent | H2, RC1 | **Dylan** (avec accord des clients) | Noms en texte en attendant |
| M26 | Photo + citation de chaque client | H9, RC6 | **Dylan** | Message type à envoyer (je peux le rédiger) |
| M27 | Logos des moyens de paiement | NV11 | Claude | Texte en v4.0. Logos seulement si les règles d'usage de MVola, Orange et Taptap le permettent |
| M30 | Couverture + 3 aperçus de pages du guide | P1, H6, B2 | Claude, à partir du PDF final de Dylan | Rendu des pages en WebP (pdftoppm), floutage partiel au-delà de la page 3 |
| M31 a–h | Pour chaque automatisation : capture du canvas n8n + capture du résultat (feuille, e-mail, PDF) | P1, B5, H6 | Claude, à partir des workflows (`src/catalogue.mjs` → JSON n8n) | Import dans une instance n8n de test, capture Playwright, données fictives |
| M32 | Couvertures typographiques des produits (fallback) | NV07 | Claude | Déjà en CSS (`.cv`) ; export WebP 1200×900 pour og:image |
| M33 a–c | Couverture + 2 pages types de chaque cours PDF | F1, B3 | Claude, à partir des cours de Dylan | Comme M30 |
| M34 | Photo de session de formation (vraie) | F1, H3 | **Dylan** | `voice.webp` en attendant |
| M40 | Vidéos de défilement des 4 sites (8–12 s, muettes, WebM + MP4, < 1,5 Mo) | RC2 (NV26) | Claude | Enregistrement Playwright des sites en ligne, compression ffmpeg |
| M41 | og:image par produit et par service | SEO | Claude | Générées au build à partir de la couverture typographique |
| M42 | Icônes (problèmes, garanties, menu boutique) | NV13, NV24, B7 | Claude | Lucide (licence ISC), intégrées au sprite SVG existant |

## C. Règles de production

- **Formats :**
  - WebP, avec AVIF en option ; `srcset` 720 et 1440 ;
  - poids < 200 Ko par image au-dessus de la ligne de flottaison, < 120 Ko ailleurs ;
  - `width` et `height` toujours renseignés.
- **Chargement :** image du hero en `fetchpriority="high"`, tout le reste en `loading="lazy"`.
- **Captures de projets clients :**
  - toujours la version en ligne, datée dans le nom de fichier ;
  - ADES uniquement sur données de démonstration, mention sous l'image.
- **Textes alternatifs :** ils décrivent le contenu (« Page d'accueil du site MIEL sur ordinateur »), jamais « image de ». Ils sont traduits dans les trois langues.
- **Interdits :**
  - photos de stock de personnes ;
  - faux écrans présentés comme réels ;
  - logos sans accord ;
  - photos de clients sans consentement.
