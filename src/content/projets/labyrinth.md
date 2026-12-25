---
titre: "Labyrinth"
domaine: optimisation
ordre: 5
category: "academique"
resume: "Générer des labyrinthes, les analyser et regarder des visiteurs en chercher la sortie."
role: "Visites du labyrinthe (main droite et ses variantes), générateur « by path » et écriture des labyrinthes dans des fichiers."
dateDebut: "18/09/2024"
dateFin: "14/03/2025"
tags: ["Algorithmique", "Graphes", "Université"]
stack:
  langages: ["C"]
  technologies: ["Git", "GitHub", "CMake"]
  competences:
    logiciel: ["SDL2"]
members: ["Micky MARI", "Vincent BRUNEAU", "Anna MIELCAREK"]
liens:
  - type: code
    url: "https://github.com/Universite-de-Bordeaux/labyrinth"
cover: "../../assets/projets/labyrinth/cover.png"
coverAlt: "Un labyrinthe généré par le programme"
galerie:
  - src: "../../assets/projets/labyrinth/galerie1.png"
    alt: "Aide affichée par la ligne de commande"
  - src: "../../assets/projets/labyrinth/galerie2.png"
    alt: "Labyrinthe 10×10 en peigne"
  - src: "../../assets/projets/labyrinth/galerie3.png"
    alt: "Labyrinthe 10×10 à sens unique"
  - src: "../../assets/projets/labyrinth/galerie4.png"
    alt: "Labyrinthe 10×10 à un seul peigne"
  - src: "../../assets/projets/labyrinth/galerie5.png"
    alt: "Labyrinthe 10×10 généré par « hunt and kill »"
  - src: "../../assets/projets/labyrinth/galerie6.png"
    alt: "Labyrinthe 10×10 en croix"
---

Projet à trois de création de labyrinthes et de solveurs dans le cadre de la matière « projet de programmation » du complément CMI.

Le programme, écrit en C avec un affichage SDL2, génère des labyrinthes avec plusieurs algorithmes, les analyse (connexité, plus court chemin…) et anime des visiteurs qui cherchent la sortie sans connaître le terrain. Un mini-jeu permet aussi de s'y perdre soi-même au clavier.

J'ai travaillé sur les visites du labyrinthe, dont l'algorithme de la main droite et ses variantes qui repèrent les culs-de-sac, sur le générateur « by path » et sur l'écriture des labyrinthes dans des fichiers.
