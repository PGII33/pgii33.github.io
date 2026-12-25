---
titre: "Finding Nemo"
domaine: optimisation
ordre: 4
category: "academique"
resume: "Protéger assez de poissons de chaque espèce en fermant le moins de zones de pêche possible."
role: "Premières heuristiques gloutonnes, puis première méthode sous contrainte de zones rectangulaires."
dateDebut: "20/02/2024"
dateFin: "03/06/2024"
tags: ["Algorithmique", "Optimisation", "Environnement", "Université"]
stack:
  langages: ["Python"]
  technologies: ["Git", "GitHub"]
  competences:
    optimisation: ["Heuristiques gloutonnes", "Formalisation de problème"]
members: ["Micky MARI", "Ethan FACCA", "quentin-msns"]
liens:
  - type: code
    url: "https://github.com/untypequicode/finding-nemo"
cover: "../../assets/projets/finding-nemo/cover.png"
galerie:
  - src: "../../assets/projets/finding-nemo/cover.png"
    alt: "Effet du nombre de zones rectangulaires autorisées sur la solution"
  - src: "../../assets/projets/finding-nemo/galerie1.png"
    alt: "Quatre heuristiques sur la même grille (noir : terre, gris : zones protégées)"
---

Projet d'optimisation réalisé à trois en première année : protéger assez de poissons de chaque espèce en fermant le moins de zones possible à la pêche.

Le fond marin est une grille, avec un effectif par espèce dans chaque case d'eau. On cherche d'abord à atteindre les quotas librement, puis avec un nombre limité de zones rectangulaires qui ne se touchent pas.

J'ai écrit les premières heuristiques gloutonnes, puis la première méthode sous contrainte de zones rectangulaires. Volontairement naïve, elle sert de référence aux méthodes plus fines de l'équipe.
