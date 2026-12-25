---
titre: "HexMaster"
domaine: jeux
ordre: 2
category: "independant"
resume: "Stratégie au tour par tour sur grille hexagonale : 38 unités, 5 factions, 30 niveaux de campagne."
role: "Développement et game design, avec l'assistance d'une IA générative. Mathis et Vincent ont aidé à concevoir les unités."
dateDebut: "29/08/2025"
dateFin: "13/03/2026"
tags: ["Jeu vidéo", "Stratégie"]
stack:
  langages: ["Python"]
  technologies: ["Git", "GitHub", "GitHub Actions"]
  competences:
    logiciel: ["Pygame", "PyInstaller", "Game Design"]
members:
  - "Micky MARI (dev)"
  - "Mathis JOUSON (conception des unités, bêta-test)"
  - "Vincent BRUNEAU (conception des unités, bêta-test)"
  - "Anaëlle (FAN)"
liens:
  - type: telecharger
    url: "https://github.com/PGII33/HexMaster/releases"
    label: "Télécharger (Windows)"
cover: "../../assets/projets/hexmaster/cover.png"
coverAlt: "Logo d'HexMaster"
vignette: "../../assets/projets/hexmaster/galerie5.png"
galerie:
  - src: "../../assets/projets/hexmaster/galerie1.png"
    alt: "Menu principal"
  - src: "../../assets/projets/hexmaster/galerie2.png"
    alt: "Menu jouer"
  - src: "../../assets/projets/hexmaster/galerie3.png"
    alt: "Écran de sélection des chapitres"
  - src: "../../assets/projets/hexmaster/galerie4.png"
    alt: "Placement des unités sur la carte"
  - src: "../../assets/projets/hexmaster/galerie5.png"
    alt: "Phase de combat"
---

HexMaster est un jeu de stratégie en tour par tour dans lequel on essaie de battre d'autres factions.

Le but est de maîtriser chaque faction. Pour cela, vous devrez vaincre la campagne.

Le jeu se joue sur une grille hexagonale et compte 38 unités réparties en cinq factions. Il propose une campagne de 30 niveaux, un mode infini (l'Hexarène), du joueur contre joueur en local et un éditeur de niveaux.

J'ai développé le jeu en Python avec Pygame, avec l'assistance d'une IA générative : moteur de jeu, compétences des unités, adversaire qui évalue ses actions possibles pour jouer la meilleure, équilibrage et publication d'un exécutable Windows.
