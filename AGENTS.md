## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

## Ajouter du contenu

Les schémas de `src/content.config.ts` font foi ; le build échoue si un champ manque.

### Un projet (`src/content/projets/*.md`)

* **`domaine`** : `optimisation`, `jeux` ou `logiciel`. Décide de la section, de la couleur et du filtre.
* **`ordre`** : rang dans le domaine. La page Projets affiche les n° 1 de chaque domaine, puis les n° 2, etc.
* **`resume`** : une phrase, 130 caractères au plus. Le but du projet, pas sa liste d'outils.
* **`role`** : ce que Micky a fait, et qui a fait le reste si c'est utile. Ne rien attribuer sans source.
* **`liens`** : `type` (`jouer`, `site`, `telecharger`, `code`) et `acces` (`public`, `prive`, `connexion`). Un dépôt privé se garde, avec son accès annoncé. Sans lien, expliquer pourquoi dans `accesNote`.
* **`coverAlt`** : obligatoire si la couverture n'est pas dans la galerie. **`vignette`** : image des listes, si la couverture y est illisible. **`dessin: trajet`** : remplace l'image des listes par le dessin de la tournée.
* **`musique`** : identifiant du morceau composé pour le projet.

### Un morceau (`src/content/musiques/*.json`)

1. `ecoute` : MP3 dans `public/musiques/ecoute/` (`ffmpeg -i source.wav -c:a libmp3lame -q:a 3 sortie.mp3`). `wav` : l'original, en téléchargement.
2. `src/data/notes/<id>.json` : les notes jouées par le clavier, `[[début en s, hauteur MIDI, durée en s], …]`. Celles du site viennent d'une transcription automatique de l'enregistrement (Basic Pitch) ; un export MIDI de MuseScore donnerait les mêmes données, en plus exact.
3. Partage : avec mention de l'auteur, hors usage commercial. Décidé par Micky.

### Études et jobs

`src/content/formations/*.json` et `src/content/experiences/*.json` alimentent la même chronologie (À propos). `/jobs` reste en ligne, hors du menu.

## Design

Lire `DESIGN.md` avant de toucher à l'interface.

## JavaScript et navigation

`ClientRouter` change de page sans recharger, ce qui laisse la musique jouer. Un module ne s'exécute donc qu'une fois : tout le JavaScript est dans `src/scripts/`, importé par `site.ts`, et ce qui touche au contenu d'une page passe par `aChaquePage` (`page.ts`). Pas de `<script>` dans une page ou un composant. Un lien vers un gros fichier porte `data-astro-prefetch="false"`.

## Règles de catégorisation des projets (`tags` vs `stack`)

Le frontmatter de chaque projet dans `src/content/projets/*.md` sépare deux types d'informations :

1. **`tags`** : mots-clés descriptifs affichés **uniquement sur la fiche du projet** et les cartes (ex. `Travail en équipe`, `Nuit de l'Info`, `Global Game Jam`, `Université`, `Jeu vidéo`, `Stratégie`, etc.). Ces éléments ne sont **jamais** agrégés dans la page *À propos*.
2. **`stack`** : données techniques **agrégées automatiquement** dans la section **Compétences techniques** de `src/pages/a-propos.astro`. Elles doivent donc être concrètes, différenciantes et utiles pour un recruteur ou un pair.

### Ce qui va dans chaque champ de `stack`

* **`stack.langages`** : langages de programmation et de balisage utilisés (`Python`, `C++`, `TypeScript`, `JavaScript`, `HTML`, `CSS`, etc.).
* **`stack.technologies`** : outils transversaux de développement, versioning et environnement (`Git`, `GitHub`, `Docker`, etc.). Ne pas y placer les frameworks web (`Astro`, `Tailwind CSS`) qui vont dans `competences.web`.
* **`stack.competences.web`** : frameworks, bibliothèques et technologies web spécifiques (`Astro`, `Tailwind CSS`, etc.).
* **`stack.competences.optimisation`** : méthodes et concepts précis de recherche opérationnelle / optimisation (`Programmation linéaire`, `Formalisation de problème`, `Heuristiques`, `Métaheuristiques`, `Solveurs`, etc.).
  * *À éviter* : termes génériques trop vagues comme `Algorithmique`, `Optimisation`, `Graphes` ou `Structures de données`.
* **`stack.competences.ia`** : librairies Python et méthodes concrètes utilisées en IA / data (`scikit-learn`, `pandas`, `numpy`, `NLP`, `Analyse de sentiment`, etc.).
* **`stack.competences.logiciel`** : bibliothèques, moteurs et frameworks applicatifs ou jeu vidéo (`Pygame`, `Godot`, `SDL2`, etc.).
  * *À éviter* : notions génériques ou évidentes comme `Travail en équipe`, `Prototypage rapide` ou `Conception logicielle` (les réserver à `tags` si besoin sur la fiche projet).

> **Note** : La section **Compétences techniques** de la page *À propos* est générée dynamiquement à partir des projets. Il est normal que certaines catégories soient temporairement vides ou allégées tant que tous les fichiers `.md` n'ont pas été mis à jour selon ces règles.

## Agent skills

### Issue tracker

Issues and specs live in GitHub Issues (`PGII33/pgii33.github.io`), via the `gh` CLI. See `docs/agents/issue-tracker.md`.

### Triage labels

The five default labels: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: `GLOSSARY.md` and `docs/adr/` at the repo root. See `docs/agents/domain.md`.
