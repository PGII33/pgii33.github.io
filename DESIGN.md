---
name: Micky MARI
description: Un portfolio en bento clair, des cases de tailles différentes et très peu de texte
colors:
  fond: "#dfe3f3"
  case: "#ffffff"
  texte: "#171a2e"
  texte-doux: "#4d5270"
  fond-sombre: "#10121e"
  case-sombre: "#20243a"
  texte-sombre: "#eef0fa"
  bleu: "#3540d6"
  jaune: "#ffd35c"
  corail: "#ffb09c"
  menthe: "#bfe8d2"
typography:
  display:
    fontFamily: "Bricolage Grotesque, Onest, system-ui, sans-serif"
    fontSize: "clamp(2.2rem, 5vw, 4.5rem)"
    fontWeight: 750
    lineHeight: 1.04
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Bricolage Grotesque, Onest, system-ui, sans-serif"
    fontSize: "clamp(1.5rem, 2.2vw, 1.9rem)"
    fontWeight: 750
    lineHeight: 1.08
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Onest, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
rounded:
  tuile: "clamp(24px, 2.4vw, 30px)"
  nom: "18px"
  bouton: "99px"
components:
  tuile:
    backgroundColor: "{colors.case}"
    textColor: "{colors.texte}"
    rounded: "{rounded.tuile}"
    padding: "clamp(22px, 2.2vw, 32px)"
  bouton:
    backgroundColor: "{colors.texte}"
    textColor: "{colors.case}"
    rounded: "{rounded.bouton}"
    padding: "0.5rem 1.35rem"
    height: "3rem"
  bouton-hover:
    backgroundColor: "{colors.bleu}"
  bouton-doux:
    backgroundColor: "{colors.fond}"
    textColor: "{colors.texte}"
---

## Overview

Style choisi par Micky : un bento clair dont les cases ont toutes une taille différente, avec peu de contenu. L'accueil tient sur un écran d'ordinateur en quatre cases. Les tokens vivent dans `src/styles/global.css`.

## Colors

Fond lavande, cases blanches, quelques cases en aplat. Jaune pour l'optimisation, corail pour les jeux, menthe pour le reste, bleu pour la musique et le lecteur. Texte foncé partout en clair, sauf sur le bleu (blanc). `data-domaine` fournit `--teinte`.

Thème clair ou sombre selon l'appareil, sauf si le visiteur choisit avec le bouton de l'en-tête (mémorisé dans le navigateur, `data-theme="dark"`). Les cases utilisent `--color-case` et `--color-texte`, qui changent avec le thème. Une surface colorée porte la classe `.aplat` : elle garde les valeurs claires, donc un texte foncé, dans les deux thèmes.

## Typography

Bricolage Grotesque pour les titres, Onest pour lire. Rien sous 15 px. Chiffres tabulaires pour les durées.

## Layout

`.bento` : douze colonnes à partir de 52rem, une seule en dessous. La liste des projets est une grille de quatre colonnes (deux sur téléphone) ; `src/lib/tuiles.ts` choisit les tailles pour qu'il n'y ait jamais de trou, y compris après un filtre.

## Elevation & Depth

À plat, sans ombre portée.

## Shapes

Cases très arrondies, boutons en pilule, lecture dans un rond.

## Motion

Le mouvement explique un changement, il ne décore pas. Entre 120 et 600 ms, départ rapide et arrivée douce (`cubic-bezier(0.16, 1, 0.3, 1)`). Rien ne bouge si l'appareil demande moins d'animations.

- Changement de page : fondu court, l'en-tête reste en place et sa pastille glisse. L'image d'un projet passe de sa case à sa fiche.
- Filtre des projets : les cases gardées glissent vers leur nouvelle place.
- Accueil : les quatre cases se posent l'une après l'autre.

## Components

- **Tuile** (`.tuile`) : toute information vit dans une case. `.ouvre` rend la case entière cliquable.
- **Lecteur** (`Lecteur.astro`, `Clavier.astro`) : un clavier de piano dont les touches s'allument avec les notes du morceau. Au repos, il montre le premier accord. Un seul par page.
- **Mini-lecteur** (`MiniLecteur.astro`) : pilule bleue en bas à droite, quand la musique continue sur une page qui ne montre pas le morceau.
- **Pied de page** : une case ordinaire, qui suit le thème.
- **Tuile de projet** (`TuileProjet.astro`) : image pleine case, nom sur la couleur du domaine. Résumé sur les grandes seulement.
- **Tournée** (`Trajet.astro`) : le dessin de l'optimisation, le plus court chemin par dix points d'exemple. Se trace une fois.

## Do's and Don'ts

- Enlever avant d'ajouter : l'accueil garde un mot par domaine.
- Pas de planning en rectangles ni de tracé de notes en barres : écartés par Micky.
- Varier la taille des cases sans laisser de trou.
- Annoncer l'accès d'un dépôt privé sur sa fiche.
