---
titre: "Labyrinth"
category: "academique"
featured: false
dateDebut: "18/09/2024"
dateFin: "14/03/2025"
tags: ["Algorithmique", "Graphes", "Université"]
stack:
  langages: ["C"]
  technologies: ["Git", "GitHub", "CMake"]
  competences:
    logiciel: ["SDL2"]
members: ["Micky MARI", "Vincent BRUNEAU", "Anna MIELCAREK"]
link: "https://github.com/Universite-de-Bordeaux/labyrinth"
cover: "../../assets/projets/labyrinth/cover.png"
galerie:
  - src: "../../assets/projets/labyrinth/galerie1.png"
    alt: "Usage"
  - src: "../../assets/projets/labyrinth/galerie2.png"
    alt: "10x10 Comb Maze"
  - src: "../../assets/projets/labyrinth/galerie3.png"
    alt: "10x10 One Way Maze"
  - src: "../../assets/projets/labyrinth/galerie4.png"
    alt: "10x10 One Comb Maze"
  - src: "../../assets/projets/labyrinth/galerie5.png"
    alt: "10x10 Hunt and Kill Maze"
  - src: "../../assets/projets/labyrinth/galerie6.png"
    alt: "10x10 Cross Maze"
---

Projet à trois de création de labyrinthes et de solveurs dans le cadre de la matière « projet de programmation » du complément CMI.

Le programme, écrit en C avec un affichage SDL2, génère des labyrinthes avec plusieurs algorithmes, les analyse (connexité, plus court chemin…) et anime des visiteurs qui cherchent la sortie sans connaître le terrain. Un mini-jeu permet aussi de s'y perdre soi-même au clavier.

J'ai travaillé sur les visites du labyrinthe, dont l'algorithme de la main droite et ses variantes qui repèrent les culs-de-sac, sur le générateur « by path » et sur l'écriture des labyrinthes dans des fichiers.
