---
name: Dylan Mickaël Rakotonarivo
description: Portfolio bilingue, photographie personnelle et preuves de réalisation.
colors:
  ink: "#151515"
  paper: "#f2efe7"
  accent: "#ff7654"
  accent-light-text: "#b33a21"
  secondary-dark: "#c6c1b7"
  secondary-light: "#57554f"
  rule-dark: "#68645d"
  rule-light: "#a9a59d"
  surface-dark: "#20201e"
  surface-light: "#e7e3da"
  chat-accent: "#ff987c"
  chat-rule: "#49463e"
  form-rule: "#823f2b"
  form-placeholder: "#54271c"
  project-sage: "#d9e1d9"
  project-sand: "#e4d9cb"
  project-green: "#c8d9af"
typography:
  display:
    fontFamily: "Anton, Arial, sans-serif"
    fontSize: "clamp(90px, 10.4vw, 164px)"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "-.02em"
  headline:
    fontFamily: "Anton, Arial, sans-serif"
    fontSize: "clamp(65px, 8vw, 120px)"
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: "-.025em"
  title:
    fontFamily: "TikTok, Arial, sans-serif"
    fontSize: "30px"
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: "-.03em"
  body:
    fontFamily: "TikTok, Arial, sans-serif"
    fontSize: "18px"
    lineHeight: 1.6
  label:
    fontFamily: "TikTok, Arial, sans-serif"
    fontSize: "13px"
rounded:
  square: "0"
  project: "6px"
  project-mobile: "4px"
  round: "50%"
spacing:
  edge: "clamp(24px, 4vw, 72px)"
  compact: "12px"
  regular: "24px"
  section: "100px"
components:
  wizard-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.square}"
    padding: "13px 24px"
  wizard-primary-hover:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
  wizard-secondary:
    textColor: "{colors.ink}"
    padding: "13px 24px"
    rounded: "{rounded.square}"
  chat-submit:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.ink}"
    width: "46px"
    height: "46px"
  chat-panel:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.square}"
  project-panel:
    backgroundColor: "{colors.project-sage}"
    textColor: "{colors.ink}"
    rounded: "{rounded.project}"
---

# Design System: Le code et la voix

## Overview

**Creative North Star: "Le code et la voix"**

Une présence personnelle franche : photographie réelle, grandes lettres condensées et surfaces sobres. Le travail web, les outils métier, l’automatisation et la transmission sont montrés par leurs preuves. L’impact externe et interne reste implicite dans les réalisations et les offres, sans slogan explicatif.

Références confirmées : [Duties.xyz via Refero](https://styles.refero.design/style/e75b3106-fc5b-4bb8-8d7d-a7ab224fd27d), pour la typographie monumentale et les surfaces franches ; [Active Theory via Refero](https://styles.refero.design/style/3416bd14-96bb-4c23-bd01-b2ea178ba5ce), pour le média occupant la scène et l’interface discrète, sans WebGL cosmique ; [Kaznarah](https://www.kaznarah.com/), fourni par l’utilisateur, pour le rythme photo/personnalité, projets-compétences et contact. Le corail est propre à Dylan, sans attribution aux références.

Ce document réconcilie les directions antérieures avec la version actuelle. Les anciennes déclarations CSS surchargées ne constituent pas des règles.

**Key Characteristics:**

- Photographie personnelle et preuves contextualisées.
- Anton monumental, contenu TikTok Sans et surfaces corail.
- Thèmes sombre et clair ; français et anglais de même importance.
- Lignes d’offres et interactions natives lisibles.

## Colors

### Primary

Le corail `accent` sert aux grandes surfaces de contact et de parole, aux accents du thème sombre et au bouton d’envoi du chat. Sur papier, les lettres accentuées et états sélectionnés emploient `accent-light-text`. Les surfaces corail conservent `accent` dans les deux thèmes.

### Neutral

Le thème sombre associe fond `ink` et texte `paper` ; le thème clair inverse ces rôles. Les couples `secondary-dark` / `secondary-light`, `rule-dark` / `rule-light` et `surface-dark` / `surface-light` suivent le thème. Le chapitre mémoire reste papier. Le panneau assistant reste encre dans les deux thèmes avec `chat-rule` et `chat-accent`. Les panneaux projets gardent sauge, sable et vert avec texte encre. Les champs sur corail emploient `form-rule` et `form-placeholder`.

**The Contrast Rule.** Sur papier, utiliser l’accent de texte du thème clair ; sur corail et surfaces claires, conserver texte et focus encre.

## Typography

**Display Font:** Anton, avec Arial et sans-serif en secours.
**Body Font:** TikTok Sans, chargé localement sous le nom CSS TikTok, avec Arial et sans-serif en secours.

Anton porte les titres de scène ; TikTok Sans porte paragraphes, offres, questions et contrôles. Le display correspond au hero desktop, le headline aux grands chapitres, avec des ajustements locaux pour offres et contact. Le titre d’offre suit title. Le corps suit body et les paragraphes restent limités à (65ch). Les métadonnées, sources et progressions emploient les petites tailles établies. La composition doit tolérer les variations de longueur FR/EN.

## Layout

Le conteneur commun atteint (1800px), avec marges fluides `edge`. Le hero actuel place le titre à gauche et la vraie photo de Dylan au travail à droite ; la facette Voix remplace réellement son média et son texte. Aucun visuel client n’occupe l’accueil. Les quatre offres forment des lignes séparées à trois colonnes : titre, explication et action.

Les projets sont de grands panneaux avec captures. Leur empilement sticky est réservé aux écrans d’au moins (1000px) sans préférence de mouvement réduit. Les principaux paliers sont (1100px), (760px) et (360px). Au palier intermédiaire l’action d’offre passe sous sa description ; sur mobile les colonnes se superposent, la photo du hero passe sous le titre et l’en-tête se distribue sur deux rangées.

La galerie ADES montre le workbench en pleine largeur, puis graphe et terminal côte à côte ; sur mobile les trois captures se superposent. L’assistant associe introduction et panneau de conversation. Le contact contient trois étapes : besoin, contexte, coordonnées.

## Elevation & Depth

La profondeur vient des contrastes de surfaces, images, filets et empilements ; les composants actuels n’emploient pas d’ombres portées. Les médias restent nets. Les transitions déclarées utilisent l’accélération commune (cubic-bezier(.22,1,.36,1)). Flèches et captures ont des réponses discrètes au survol. La préférence de mouvement réduit désactive animations, transitions et sticky des projets, avec défilement immédiat et contenus visibles.

## Shapes

Champs, boutons rectangulaires, panneau de conversation et captures gardent des angles nets. Les panneaux projets seuls utilisent `project`, puis `project-mobile`. Les liens circulaires et le bouton de scène utilisent `round`. Les filets fins structurent offres, navigation, données et progression.

## Components

### Buttons

Les actions Continuer/Envoyer sont encre avec texte papier sur la surface corail ; leur survol passe à papier/encre. Retour et nouvelle demande sont transparents et bordés. Les actions de progression gardent une hauteur minimale de (52px). Les contrôles de thème et langue gardent des cibles minimales de (44px), un filet inférieur et un état accessible ; les préférences sont conservées localement. Le focus visible mesure (3px), avec décalage adapté au contexte.

### Cards / Containers

Les projets sont des panneaux de preuve colorés ; les offres restent des lignes ouvertes séparées par des filets. Les captures ADES sont explicitement légendées comme données de démonstration. Le panneau de conversation sombre possède une zone de messages défilante.

### Inputs / Fields

Les champs natifs sur corail sont transparents et soulignés ; le contexte est un textarea encadré. Les objectifs sont de grandes lignes radio à deux colonnes sur desktop, puis une sur mobile. Le choix actif et le survol passent en encre/papier, et le focus clavier encadre toute la ligne. Le parcours expose validation, retour, envoi occupé/désactivé, erreur, confirmation et redémarrage. Le succès apparaît uniquement après confirmation serveur de l’enregistrement Supabase ; le lien e-mail reste disponible.

### Navigation

L’en-tête associe identité, liens internes, FR/EN et clair/sombre. La navigation mobile utilise une seconde rangée. La traduction couvre textes, champs, états et attributs accessibles ; les réponses de chat déjà reçues conservent leur langue d’origine.

### Assistant

Le panneau sombre rassemble état, historique, questions suggérées, champ natif et bouton corail. L’assistant Groq s’appuie sur une base documentée via le backend Supabase et affiche les sources renvoyées. Recherche, indisponibilité et limitation de requêtes ont des messages explicites. Les sources restent des liens soulignés pour vérifier la réponse.

## Do's and Don'ts

### Do:

- **Do** conserver les photographies personnelles et contextualiser les captures de démonstration.
- **Do** appliquer les rôles de couleur du thème et garder le panneau assistant sombre.
- **Do** vérifier les deux langues, les focus et les états du formulaire.
- **Do** garder les contenus visibles et utilisables avec mouvement réduit.

### Don't:

- **Don't** restaurer le hero client, le portrait détouré initial ou le récit animé 07:28/19 sur 20, remplacés par la version actuelle.
- **Don't** transformer les quatre lignes d’offres en grille de cartes génériques.
- **Don't** afficher la confirmation de demande avant son enregistrement serveur.
- **Don't** attribuer le corail aux références ou convertir l’impact implicite en slogan imposé.

## Couche business (30 novembre 2026)

En-tête fixe avec un appel à l'action corail ; sur mobile il devient une barre basse après le hero. Le hero garde le titre et la photo, avec deux actions et une ligne de preuves. Le manifeste s'allume mot à mot au défilement : seul mouvement lié au défilement, il représente la voix. Les offres restent des lignes et portent leur fourchette. L'estimateur inverse le thème. La formation partage la surface corail de la voix. Les numéros sont réservés à la méthode, une vraie séquence.
