---
titre: "Projet Graphe"
domaine: optimisation
ordre: 3
category: "academique"
resume: "Acheminer une production vers ses consommateurs au moindre coût, en respectant la capacité de chaque arc."
role: "Travail en binôme : Vincent écrivait le code, je l'accompagnais pour réfléchir à la solution et orienter les choix."
dateDebut: "25/11/2026"
dateFin: "06/12/2026"
tags: ["Graphes", "Optimisation", "Flots", "Université"]
stack:
  langages: ["C++"]
  technologies: ["Git", "GitHub", "CMake"]
  competences:
    optimisation: ["Flot de coût minimum", "Plus courts chemins (Dijkstra)"]
members: ["Micky MARI", "Vincent BRUNEAU (dev)"]
liens:
  - type: code
    url: "https://github.com/Universite-de-Bordeaux/Projet-Graphe"
    acces: prive
cover: "../../assets/projets/projet-graphe/cover.png"
galerie:
  - src: "../../assets/projets/projet-graphe/cover.png"
    alt: "Mesure des temps de résolution sur les instances"
  - src: "../../assets/projets/projet-graphe/galerie1.png"
    alt: "Résolution d'une petite instance"
---

Programme en C++20 qui calcule un flot de coût minimum dans un réseau : comment acheminer une production vers des consommateurs au moindre coût, en respectant la capacité de chaque arc.

Il utilise l'algorithme des plus courts chemins successifs : à chaque étape, Dijkstra cherche le chemin le moins cher dans le graphe résiduel, sur des coûts réduits, puis on y fait passer le plus de flot possible. Le programme détecte aussi les instances sans solution et vérifie ses résultats. Sur 14 des 15 instances fournies, ils sont identiques à ceux d'un solveur de référence ; la plus grande n'aboutit pas en deux minutes.

Ce projet a été mené en binôme pour le cours « Graphes et Algorithmes » : Vincent écrivait le code et je l'accompagnais tout au long du travail pour réfléchir à la solution et orienter les choix.
