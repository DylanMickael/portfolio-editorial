# Dylan Rakotonarivo — Portfolio

[Voir le portfolio](https://dylanmickael.github.io/portfolio-editorial/)

Landing page personnelle « Du code. De la voix. » : MIEL Corporate, JK Glow et Association Gazela au premier plan, puis le mémoire multi-agent chez ADES, le parcours ENI/ADES, le slam, Artceni, l’intervention à l’Alliance française et les explorations LOVA et Haj’aina. Captures réelles, photographies personnelles, animations GSAP et navigation accessible avec respect de la réduction des mouvements.

## Développement

```sh
npm ci
npm run build
python3 -m http.server --directory dist 4173
```

Ouvrir http://localhost:4173. Le build génère `dist/` et `docs/`. GitHub Pages publie `main`, dossier `/docs`. Après une modification, reconstruire puis committer les sources et `docs/`.

Les sources des visuels sont dans [ASSETS.md](ASSETS.md), la recherche biographique dans [research/PARCOURS.md](research/PARCOURS.md), les choix visuels dans [DESIGN.md](DESIGN.md). Les descriptions des sites n’attribuent aucun résultat commercial ni périmètre contractuel non confirmé.

## Vérifications

Contrôles dans Playwright : largeurs 320, 390, 768, 1024 et 1440 px, absence de débordement et d’erreur console, images chargées, ancres présentes, navigation et détails fonctionnels. Revue visuelle ordinateur/mobile ; contraste des focus corrigé. Contrôle rédactionnel : aucune erreur ni alerte.

Le contrôle automatique Taste n’a pas pu s’exécuter faute de Chrome local ; les captures et vérifications navigateur ont été réalisées dans le conteneur Playwright ADES.

Demande de devis : formulaire validé dans le navigateur, puis lien vers un e-mail prérempli et copie du brief. Le visiteur relit et envoie depuis sa messagerie ; aucun service externe ni stockage de ses coordonnées.
