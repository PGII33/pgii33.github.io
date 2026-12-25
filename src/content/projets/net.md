---
titre: "Net"
domaine: jeux
ordre: 5
category: "academique"
resume: "Tourner les pièces d'une grille pour relier tous les tuyaux. Versions terminal, SDL2 et web."
role: "L'essentiel du solveur et du générateur de grilles, une bonne partie de l'affichage SDL2 et du JavaScript."
dateDebut: "30/09/2024"
dateFin: "27/04/2025"
tags: ["Puzzle", "Jeu vidéo", "Algorithmique", "Université"]
stack:
  langages: ["C", "JavaScript"]
  technologies: ["Git", "GitLab", "CMake"]
  competences:
    web: ["WebAssembly (Emscripten)"]
    logiciel: ["SDL2"]
members: ["Micky MARI", "Aloyse ARNAUD", "Mahe Courdurie"]
liens:
  - type: code
    url: "https://gitlab.emi.u-bordeaux.fr/pt2/backup/2024-2025/net-d22"
    acces: connexion
cover: "../../assets/projets/net/cover.png"
galerie:
  - src: "../../assets/projets/net/cover.png"
    alt: "Version web"
  - src: "../../assets/projets/net/galerie1.png"
    alt: "Version SDL2 : grille mélangée"
  - src: "../../assets/projets/net/galerie2.png"
    alt: "Version SDL2 : grille résolue"
---

Net est un jeu de puzzle : il faut tourner les pièces d'une grille d'un quart de tour pour relier tous les tuyaux en un seul réseau. Le projet a été réalisé à trois sur l'année, en C.

Une même bibliothèque de jeu alimente une version terminal, une version graphique en SDL2 et une version web compilée en WebAssembly. On peut annuler et refaire ses coups, sauvegarder, générer une grille aléatoire ou demander la solution.

J'ai écrit l'essentiel du solveur, un retour sur trace qui élague les orientations incompatibles et compte les solutions, ainsi que du générateur de grilles. J'ai aussi réalisé une bonne partie de l'affichage SDL2 et du JavaScript de la version web.
