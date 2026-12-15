# Composants v4

Principes :
- Le style ne change pas : mêmes jetons (`--bg`, `--surface`, `--ink`, `--line`, `--teal` orange, `--night`), rayons de 8 à 32 px, boutons pilule, verre, halos, Bricolage, Geist et Geist Mono.
- Le site reste en **HTML, CSS et JS vanilla avec GSAP** : pas de React. Les bibliothèques en ligne (21st.dev, shadcn/ui, Magic UI, Aceternity UI, Origin UI) servent de **référence de comportement et de mise en page**. On réécrit chaque composant dans nos jetons ; on n'installe rien.
- Accessibilité :
  - chaque composant interactif suit le motif WAI-ARIA correspondant (APG) ;
  - toute animation est coupée sous `prefers-reduced-motion`.

## A. Ce qu'on garde du design system actuel (DS)

| ID | Composant | Fichier | Usage v4 |
|---|---|---|---|
| DS01 | En-tête en verre, menu mobile, langue, thème | layout.mjs / styles.css `.hd` | G1 (+ sous-menu NV24) |
| DS02 | Boutons pilule (`.btn`, `-o`, `-w`), lien flèche (`.lnk`) | ui.mjs | partout |
| DS03 | Label Geist Mono (`.lab`) | ui.mjs | sur-titres |
| DS04 | Tags / pastilles (`.tag`) | styles.css | outils, catégories |
| DS05 | Halos et grille de points (`.deco`) | ui.mjs | hero, aiguilleur, appel final |
| DS06 | Bandeau défilant (`.mq`) | ui.mjs | **retiré de l'accueil** ; base de NV02 |
| DS09 | Texte qui s'allume au scroll (SplitText) | app.js | A2 seulement |
| DS12 | Onglets segmentés (`[data-day]`) | app.js | H7 (deux parcours) |
| DS14 | Rangées clé / valeur (`.rows`) | ui.mjs | fiche projet, facturé à part, paiement |
| DS16 | Liste éditoriale numérotée (`.loc`) | ui.mjs | SV2, garanties, sécurité paiement |
| DS17 | Formules et prix (`.plans`) | ui.mjs | S5, BC3, F7 |
| DS18 | Bandeau pilote / encart (`.pilot`) | ui.mjs | alternatives, service lié |
| DS19 | FAQ `details` animée | ui.mjs | partout, + variante « programme » |
| DS20 | Appel final nuit + grand mot | ui.mjs | accueil seulement ; ailleurs NV12 |
| DS21 | Footer nuit | layout.mjs | G4 |
| DS23 | Encadré d'achat collant (`.buy`, `.opt`) | pages.mjs | P3, F3 |
| DS24 | Liste numérotée « inside » | styles.css | sommaire, acquis |
| DS25 | Bloc auteur (`.seller`) | pages.mjs | P8, F8 |
| DS26 | Prose (`.prose`) | styles.css | légal, résumés |
| DS27 | Champs de formulaire (`.form`, `.field`, `.check`) | styles.css | contact, commande |
| DS28 | Pastilles de choix (`.pick`) | app.js | choix du service |
| DS29 | Référence et copier (`.ref`, `[data-copy]`) | forms.js | K3, Y3 |
| DS30 | Stepper de commande | styles.css | K1–K4 |
| DS31 | Assistant (bouton bot + dialogue) | chat.js | G3 |
| DS32 | En-tête de page (`.ph`) + fil d'Ariane | ui.mjs | toutes les pages intérieures |

**Retirés de la v4** (ils restent dans le code de Lemuria) :
- split sticky à six offres et panneau de faux chat ;
- galerie horizontale épinglée ;
- réglages et journal (`control`) ;
- cadre incliné avec fausse carte de commande ;
- liste « Fait pour Madagascar » (son contenu passe dans H10 et la FAQ).

## B. Nouveaux composants (NV)

Chaque fiche donne : le rôle, les références en ligne, l'adaptation dans le design system, l'accessibilité et le comportement mobile. Pour 21st.dev, ce sont des **termes à chercher** dans le registre : les URL de composants y changent souvent.

### NV01. Hero portrait (split texte + photo)
- **Rôle :** H1, A1. Une vraie personne au premier écran.
- **Références :**
  - 21st.dev, recherche « hero with image » et « hero split » ;
  - shadcn/ui blocks « Hero » ;
  - Magic UI « Blur Fade » pour l'entrée.
- **Adaptation :**
  - Grille 7/5. La photo est dans un cadre `--r-lg`, avec une légère rotation à l'arrivée (reprise du cadre Lemuria, sans le faux écran).
  - Une pastille flottante en verre : « Disponible en janvier ».
  - Un badge « 8 distinctions » en bas à gauche.
  - Le titre entre en SplitText, comme la v3.
- **Mobile :** la photo passe sous le texte en ratio 4:3, les CTA prennent toute la largeur.

### NV02. Bande clients (logo cloud)
- **Rôle :** H2.
- **Références :** Magic UI « Marquee » (variante logos) ; 21st.dev « logo cloud » ; Tailwind UI « Logo clouds ».
- **Adaptation :**
  - Statique s'il y a 6 éléments au plus. Défilement lent (DS06), en pause au survol, seulement au-delà de 6.
  - Logos monochromes `--ink` à 60 % d'opacité, couleur au survol.
  - Tant qu'aucun accord n'existe, les noms s'affichent en Bricolage.
- **A11y :** liste `ul`, `aria-label="Clients"`. Les doublons du défilement sont en `aria-hidden`.

### NV03. Bento aiguilleur (« Que cherchez-vous ? »)
- **Rôle :** H3 (fond nuit), S3 (variante claire).
- **Références :** Magic UI « Bento Grid » ; Aceternity UI « Bento Grid » ; 21st.dev « bento ».
- **Adaptation :**
  - 3 cartes, la première plus large (2/3 de la largeur sur deux rangées).
  - Chaque carte : un label, un titre en Bricolage, une phrase, 3 tags d'exemples, un visuel recadré en bas qui sort de la carte, et un lien flèche.
  - Au survol, halo orange (`--grad`) et visuel qui monte de 8 px.
- **A11y :** chaque carte est un `<a>` entier, avec un titre `h3`.
- **Mobile :** une colonne, visuel réduit.

### NV04. Carte service illustrée
- **Rôle :** H4.
- **Références :** 21st.dev « feature card » ; shadcn « Card ».
- **Adaptation :**
  - Une grille de 4 cartes.
  - En haut, une capture recadrée sur `--surface` avec un léger zoom au survol.
  - En bas, le titre (la promesse), une phrase et une flèche. Aucun prix.
- **Mobile :** carrousel à défilement magnétique (scroll-snap) avec un aperçu de la carte suivante.

### NV05. Mockups navigateur + téléphone
- **Rôle :** H5, S1, R2, RC2, RC5.
- **Références :** Magic UI « Safari » et « iPhone 15 Pro » ; 21st.dev « browser mockup » et « device mockup ».
- **Adaptation :**
  - Barre de navigateur en CSS (3 points, URL en Geist Mono) et coque de téléphone en CSS (rayon 32 px, encoche) : aucun PNG.
  - Le téléphone chevauche le navigateur en bas à droite.
  - Variante « page entière » : la capture longue (`*-page.webp`) défile dans le cadre au survol, ou au scroll sur mobile (GSAP, `object-position`).
- **A11y :** l'image porte un `alt` descriptif, le cadre est décoratif.

### NV06. Rangée projet / récit au scroll
- **Rôle :** H5 (vignettes), R2, S4, RC4.
- **Références :**
  - Aceternity UI « Sticky Scroll Reveal » pour RC4 ;
  - 21st.dev « case study card » et « feature section with image ».
- **Adaptation :**
  - **Rangée** : image à gauche et texte à droite, alternés d'une rangée à l'autre. Secteur en label, titre, 2 lignes, tags, lien.
  - **Récit (RC4)** : 4 blocs (contexte, besoin, réponse, livré) à gauche. L'image collante à droite change à chaque bloc, en fondu.
- **Mobile :** l'image passe au-dessus du texte, sans effet collant.

### NV07. Carte produit (boutique)
- **Rôle :** H6, B2–B5, S9, P10.
- **Références :**
  - Gumroad (page Discover) et Lemon Squeezy store ;
  - 21st.dev « product card » ;
  - shadcn « Card » + « Badge ».
- **Adaptation :**
  - Couverture 4:3 : image réelle ou couverture typographique (le `.cv` actuel).
  - Pastille du type (Formation, Guide, Automatisation).
  - Titre, une ligne, puis le pied de carte :
    - **prix** « dès 9 € » et ariary dessous, sauf sur l'accueil où il n'y a pas de prix ;
    - à droite, la durée ou le format.
  - Variante **large** (B2) : couverture à gauche, texte et bouton à droite.
- **Mobile :** 1 colonne ; 2 colonnes à partir de 640 px.

### NV08. Timeline d'étapes
- **Rôle :** H7, SV4, S7, B6, C4, K4, Y2, A4.
- **Références :** 21st.dev « timeline » ; Aceternity UI « Timeline » (ligne qui se remplit au scroll) ; Origin UI « Timeline ».
- **Adaptation :**
  - Ligne verticale `--line` qui se remplit en orange au scroll (ScrollTrigger scrub).
  - Numéros en pastilles Geist Mono.
  - Chaque étape : titre, phrase, et une puce de résultat (« Devis écrit »).
  - Variante horizontale pour 3 étapes (B6).
- **A11y :** `ol`. Le remplissage est décoratif.

### NV09. Compteurs animés
- **Rôle :** H1 (ligne de preuves), H8, A3, SV2 (prix).
- **Références :** Magic UI « Number Ticker » ; 21st.dev « animated counter ».
- **Adaptation :**
  - Chiffre en Bricolage 64 px et libellé en Geist.
  - Le compte se déroule une fois à l'entrée dans l'écran.
  - Le texte final est dans le HTML, donc lisible sans JS.

### NV10. Carrousel photos (événements, prises de parole)
- **Rôle :** H8, R3, A6.
- **Références :** shadcn « Carousel » (Embla) ; 21st.dev « gallery carousel » ; Aceternity « Apple Cards Carousel ».
- **Adaptation :**
  - Défilement natif avec scroll-snap, flèches précédent / suivant (`.btn-o`).
  - Cartes 3:4 avec la légende en bas sur un dégradé nuit.
  - Aucune dépendance : environ 40 lignes de JS.
- **A11y :** `role="region"` et `aria-roledescription="carrousel"`, flèches avec libellé, accessible au clavier.

### NV11. Bande moyens de paiement
- **Rôle :** H10, B6, P3, G4.
- **Références :** les pieds de page e-commerce (Shopify, Gumroad).
- **Adaptation :**
  - Pastilles au fond `--surface` avec le logo SVG monochrome, ou à défaut le nom en Geist Mono.
  - Pas de logos de marque sans vérifier leurs règles d'usage : les noms en texte suffisent en v4.0.

### NV12. Double appel final
- **Rôle :** H12, SV7, S11, R4, A8, C2, Q3.
- **Références :** 21st.dev « CTA section » ; shadcn blocks « CTA ».
- **Adaptation :**
  - Deux cartes côte à côte : A est nuit avec halo, B est `--surface`.
  - Chacune a un titre, une phrase et un bouton.
  - Le grand mot « Dylan » (DS20) seulement sur l'accueil.

### NV13. Cartes « vous vous reconnaissez ? »
- **Rôle :** S2, SV3.
- **Références :** 21st.dev « pain points » et « problem section ».
- **Adaptation :**
  - 3 cartes, chacune avec une icône Lucide (trait 1,6, `--teal`), un titre et une phrase.
  - En SV3, chaque carte mène à un service.

### NV14. Tableau comparatif
- **Rôle :** S6, BC3 (automatisations).
- **Références :** shadcn blocks « Pricing comparison » ; 21st.dev « comparison table ».
- **Adaptation :**
  - `table` réelle : en-têtes collants, colonne mise en avant sur fond `--surface`, ✓ en orange, — en `--line`.
  - **Mobile** : un accordéon par formule ; on évite le tableau qui défile.

### NV15. Recherche et filtres
- **Rôle :** B1, BC2, R1, Q1, N1.
- **Références :** shadcn « Command » (cmdk) pour la recherche ; 21st.dev « filter chips ».
- **Adaptation :**
  - Champ pilule avec une icône loupe.
  - Les filtres sont les pastilles DS28. Le filtrage se fait côté client, avec le hash dans l'URL.
  - La recherche couvre les titres, descriptions et tags, sans index serveur.
  - **Sans JS**, les filtres sont des ancres vers les rayons.
- **A11y :** `role="search"`, et le nombre de résultats est annoncé (`aria-live`).

### NV16. Galerie produit (vignettes + visionneuse)
- **Rôle :** P1, F1, RC5.
- **Références :** galerie produit Gumroad ; Shopify Dawn « product media » ; 21st.dev « image gallery lightbox ».
- **Adaptation :**
  - Grande image 4:3 et une rangée de vignettes dessous.
  - Le clic ouvre `<dialog>` en plein écran : flèches, Échap, glisser sur mobile.
- **A11y :** les vignettes sont des boutons avec `aria-current`.

### NV17. Barre d'achat collante (mobile)
- **Rôle :** P3, F3 sur mobile.
- **Références :** les fiches produit mobiles Shopify et Gumroad.
- **Adaptation :**
  - Barre en bas d'écran en verre : prix, puis bouton.
  - Elle apparaît quand l'encadré d'achat sort de l'écran (IntersectionObserver).
  - L'assistant remonte de 64 px quand la barre est visible.

### NV18. Liste de sessions
- **Rôle :** F3.
- **Références :** Maven, Eventbrite (cartes de session) ; 21st.dev « event list ».
- **Adaptation :**
  - Lignes radio : date en Geist Mono, format (visio ou Antananarivo), places restantes.
  - État « Date à fixer ensemble » quand il n'y a pas de session.
  - Données dans `data.mjs`, champ `sessions[]`.

### NV19. Cartes radio des moyens de paiement
- **Rôle :** K2, Y3 (lecture seule).
- **Références :** Stripe Checkout (sélecteur de moyen de paiement) ; Origin UI « radio card ».
- **Adaptation :**
  - Grille 2×2. Chaque carte a un logo ou un nom, une ligne d'aide (« Depuis Madagascar ») et une pastille cochée.
  - Bordure orange à la sélection.

### NV20. Formulaire en étapes
- **Rôle :** C3.
- **Références :** Origin UI « Stepper » ; 21st.dev « multi-step form » ; Typeform (une question par écran).
- **Adaptation :**
  - Une barre de progression en 3 segments.
  - Une étape visible à la fois ; « Retour » et « Continuer ».
  - Récap latéral collant (desktop) des choix faits.
  - La validation se fait par étape ; à la fin, la même API `enquiry` que la v3.
  - **Sans JS**, les 3 étapes s'affichent l'une sous l'autre.

### NV21. Témoignages
- **Rôle :** H9, RC6.
- **Références :** Aceternity UI « Animated Testimonials » ; Magic UI « Tweet card » (mise en page) ; 21st.dev « testimonials ».
- **Adaptation :**
  - Citation en Bricolage 28 px, puis photo ronde, nom, fonction et logo.
  - 1 citation par écran avec flèches s'il y en a plusieurs.
  - Le composant ne s'affiche pas si la liste est vide.

### NV22. Sommaire collant (pages longues)
- **Rôle :** L2, CGV.
- **Références :** sommaires des docs Stripe et Vercel ; 21st.dev « table of contents ».
- **Adaptation :**
  - Colonne gauche collante ; la section courante est en orange (IntersectionObserver).
  - Sur mobile, menu déroulant « Sur cette page ».

### NV23. Grille de distinctions
- **Rôle :** A5.
- **Références :** 21st.dev « awards grid » ; Aceternity « Focus Cards ».
- **Adaptation :**
  - Cartes : rang (« 1er prix ») en pastille orange, nom du concours, année, une ligne.
  - Une photo en tête si elle existe, sinon le fond `--surface` avec un motif de points.

### NV24. Sous-menu boutique (mega menu léger)
- **Rôle :** G1.
- **Références :** shadcn « Navigation Menu » ; 21st.dev « mega menu ».
- **Adaptation :**
  - Panneau en verre sous l'en-tête : 3 entrées (icône, titre, une ligne), plus un produit à la une à droite.
  - Ouverture au survol et au clic ; motif APG « disclosure navigation ».
  - Sur mobile, les 3 entrées s'insèrent en sous-liste dans le menu.

### NV25. Bandeau de langue suggérée
- **Rôle :** G2.
- **Références :** bandeaux de langue d'Airbnb et d'Apple.
- **Adaptation :**
  - Barre fine sous l'en-tête. Elle apparaît si `navigator.language` diffère de la langue de la page et si aucun choix n'est mémorisé.
  - Le choix est mémorisé, et la barre n'apparaît plus.

### NV26. Vidéo de défilement en boucle
- **Rôle :** RC2 (option v4.1).
- **Références :** sites d'agences (Linear, Vercel : captures vidéo silencieuses).
- **Adaptation :**
  - `<video muted loop playsinline preload="none">` avec un poster WebP, lancée seulement quand elle est visible.
  - Remplacée par l'image si `prefers-reduced-motion` est actif ou si la connexion est lente (`saveData`).

### NV27. Pour qui / pas pour qui
- **Rôle :** P6, F6.
- **Références :** pages de vente Gumroad et Maven (« Who this is for »).
- **Adaptation :**
  - Deux colonnes : ✓ « C'est pour vous si… » et × « Ce n'est pas pour vous si… ».
  - Une bordure gauche orange, puis `--line`.

## C. Récapitulatif par page (densité de composants)

| Page | Composants dans l'ordre |
|---|---|
| Accueil | NV01 · NV02 · NV03 · NV04 · NV05/NV06 · NV07 · DS12+NV08 · NV01b+NV09+NV10 · (NV21) · NV11+DS16 · DS19 · NV12+DS20 |
| Hub services | DS32 · DS16+NV09 · NV13 · NV08 · DS18 · DS19 · NV12 |
| Page service | DS32+NV05 · NV13 · NV03b · NV06 · DS17 · NV14 · NV08 · DS14 · NV07 · DS19 · NV12 |
| Hub boutique | DS32+NV15 · NV07L · NV07×3 rayons · NV08h+NV11 · DS16 · DS19 |
| Fiche produit | NV16 · DS23+NV17 · DS16 · DS24 · NV27 · DS04 · DS25 · DS19 · NV07 |
| Fiche formation | NV16 · DS23+NV18+NV17 · DS24 · DS19 · NV27 · DS17 · DS25 · DS19 |
| Étude de cas | DS32 · NV05/NV26 · DS14 · NV06 · NV16 · NV21 · DS18 |
| À propos | NV01b · DS09 · NV09 · NV08 · NV23 · NV10 · DS04 · NV12 |
| Contact | DS32 · NV12 · NV20 · NV08 · DS16 |

Effort estimé :
- environ 18 nouveaux composants en CSS + JS vanilla ;
- environ 6 h pour les mockups, la galerie, le formulaire en étapes et la timeline ;
- environ 4 h pour le reste.
