---
titre: "Kinetic"
domaine: jeux
ordre: 6
category: "independant"
resume: "Un Pong vertical et roguelite : battre un boss, choisir une relique, passer à la salle suivante."
role: "Presque rien : j'ai testé le jeu et redirigé l'IA (Gemini) vers ce qu'il fallait faire. Elle a écrit tout le code."
dateDebut: "27/12/2026"
dateFin: "En cours"
tags: ["Jeu vidéo", "Arcade", "Roguelite", "Prototype", "Développement assisté par IA"]
stack:
  langages: ["TypeScript", "HTML", "CSS"]
  technologies: ["Git", "GitHub", "GitHub Actions", "Gemini"]
members:
  - "Micky MARI"
liens:
  - type: jouer
    url: "https://pgii33.github.io/kinetic/"
  - type: code
    url: "https://github.com/PGII33/kinetic"
cover: "../../assets/projets/kinetic/cover.png"
coverAlt: "Une parade réussie au bon moment, face au boss KRONOS-03"
vignette: "../../assets/projets/kinetic/vignette.png"
galerie:
  - src: "../../assets/projets/kinetic/galerie1.png"
    alt: "Un long échange contre PRISM-02"
  - src: "../../assets/projets/kinetic/galerie2.png"
    alt: "Le choix d'une relique entre deux salles"
---

Kinetic est un prototype de Pong en vue verticale. On renvoie la balle avec de l'effet, et une parade au bon moment (150 ms) frappe plus fort. Les échanges chargent une onde de choc.

Chaque salle oppose un boss. Entre deux salles, on choisit une relique qui change la partie : dégâts en plus, raquette plus large, énergie à chaque rebond.

Le jeu se joue à la souris, au clavier ou au doigt, et s'installe sur Android. Il est en TypeScript et Canvas 2D, sans moteur de jeu ; les sons sont générés par le navigateur.

La version en ligne est la première. La suivante, en développement, ajoute un mur de briques à casser et des améliorations gardées d'une partie à l'autre.
