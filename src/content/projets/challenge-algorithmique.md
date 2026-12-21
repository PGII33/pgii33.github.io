---
titre: "Challenge Algorithmique"
category: "academique"
featured: false
dateDebut: "29/09/2025"
dateFin: "23/12/2025"
tags: ["Optimisation", "Recherche opérationnelle", "PLNE", "Java", "Gurobi", "Heuristiques", "VRP", "Université"]
stack:
  langages: ["Java", "Shell"]
  technologies: ["Git", "GitHub", "GitHub Actions"]
  competences:
    optimisation:
      - "PLNE"
      - "Gurobi"
      - "Heuristiques gloutonnes"
      - "Recherche locale"
      - "Élimination de sous-tours (flot)"
      - "Linéarisation"
      - "VRP"
    logiciel:
      - "Exécutables JAR"
members: ["Micky MARI", "Vincent BRUNEAU"]
link: "https://github.com/Universite-de-Bordeaux/challenge_algorithmique"
galerie: []
---

Projet universitaire en équipe planifiant les tournées sur 5 jours de médecins (expertise 1 ou 2, horaire journalier max, départ/retour au dépôt) auprès de patients répartis en secteurs (visites de 30 min, demandes par niveau, max une visite/jour/patient, plafond de médecins distincts, contrainte `LIBRE`). Trois objectifs sont gérés : `MAX_PATIENTS` (défaut), `DATE_FIN` et `EQUILIBRE`. Sur 16 instances (classes A à G, 40 à 162 patients), les heuristiques atteignent 100 % dans 12 cas sur 16 (95 % minimum) ; sur les 6 instances comparées à Gurobi, le solveur obtient 100 % sur `MAX_PATIENTS` et améliore `DATE_FIN`, mais dépasse le délai sur 2/6 cas pour `DATE_FIN` et 5/6 pour `EQUILIBRE`. Le rendu comprend 6 exécutables `.jar` (lecteurs, vérificateur, évaluateur et deux solveurs).

Avec Vincent, j'ai réfléchi à la modélisation ainsi qu'aux heuristiques. J'ai ensuite implémenté le modèle, et des correctifs y ont été appliqués avec son aide.