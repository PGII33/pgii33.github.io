---
titre: "Projet PLNE"
category: "academique"
featured: false
dateDebut: "08/12/2026"
dateFin: "En cours"
tags: ["Optimisation", "Recherche opérationnelle", "Ordonnancement", "Université"]
stack:
  langages: ["Python"]
  technologies: ["Git", "GitHub"]
  competences:
    optimisation: ["PLNE", "HiGHS", "Ordonnancement"]
members: ["Micky MARI", "Aloyse ARNAUD"]
link: "https://github.com/Universite-de-Bordeaux/projet_plne"
cover: "../../assets/projets/projet-plne/cover.png"
galerie:
  - src: "../../assets/projets/projet-plne/cover.png"
    alt: "Résolution optimale d'une instance à 4 pièces"
  - src: "../../assets/projets/projet-plne/galerie1.png"
    alt: "Instance à 40 pièces, arrêtée par la limite de temps de 20 s"
---

Projet universitaire en binôme sur un problème d'ordonnancement : dans quel ordre fabriquer des pièces sur une seule machine pour minimiser la somme pondérée des retards de livraison ?

Le problème est modélisé en programmation linéaire en nombres entiers et résolu en Python avec HiGHS. Une première formulation, fondée sur les positions relatives des pièces, est en place. Elle trouve l'optimum sur une petite instance, mais atteint la limite de temps de 20 secondes dès 40 pièces. L'objectif est de la comparer à une seconde formulation, indexée sur le temps.

J'ai mis en place la structure du programme, la lecture des données et la ligne de commande. Aloyse a écrit la première version du modèle.

Le dépôt est privé : le lien n'est accessible qu'aux membres.
