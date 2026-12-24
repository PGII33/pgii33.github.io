---
titre: "Challenge Algorithmique"
category: "academique"
featured: false
dateDebut: "29/09/2025"
dateFin: "23/12/2025"
tags: ["Optimisation", "Recherche opérationnelle", "PLNE", "Java", "Gurobi", "Heuristiques", "VRP", "Université"]
stack:
  langages: ["Java", "Shell"]
  technologies: ["Git", "GitHub"]
  competences:
    optimisation:
      - "PLNE"
      - "Gurobi"
      - "Heuristiques gloutonnes"
      - "Élimination de sous-tours (flot)"
      - "Linéarisation"
      - "VRP"
members: ["Micky MARI", "Vincent BRUNEAU"]
link: "https://github.com/Universite-de-Bordeaux/challenge_algorithmique"
cover: "../../assets/projets/challenge-algorithmique/cover.png"
galerie:
  - src: "../../assets/projets/challenge-algorithmique/cover.png"
    alt: "Plannings des médecins sur une même instance : solution Gurobi à gauche, heuristiques à droite"
---

Projet universitaire en binôme : planifier sur 5 jours les tournées de médecins auprès de patients répartis en secteurs. Il faut respecter le niveau d'expertise des médecins, leur temps de travail quotidien, les trajets entre secteurs et le nombre maximal de médecins différents par patient. Trois objectifs sont possibles : `MAX_PATIENTS` (visiter le plus de patients), `DATE_FIN` (finir au plus tôt) et `EQUILIBRE` (répartir la charge).

Deux approches sont comparées : un modèle PLNE résolu par Gurobi et des heuristiques gloutonnes. Sur 16 instances (40 à 162 patients), les heuristiques servent 100 % des patients dans 12 cas, et 95 % au minimum. Sur les 6 instances comparées, Gurobi atteint 100 % sur `MAX_PATIENTS` et améliore `DATE_FIN`, mais dépasse le délai dans 2 cas sur 6 pour `DATE_FIN` et 5 sur 6 pour `EQUILIBRE`.

Vincent et moi avons réfléchi ensemble à la modélisation et aux heuristiques. J'ai ensuite implémenté le modèle PLNE en Java, avec l'aide de Vincent, qui a codé les heuristiques. Le dépôt est privé : le lien n'est accessible qu'aux membres.
