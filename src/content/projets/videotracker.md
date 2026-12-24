---
titre: "VideoTracker"
category: "academique"
featured: false
dateDebut: "04/03/2024"
dateFin: "16/05/2024"
tags: ["Physique", "Vidéo", "Application de bureau", "Université"]
stack:
  langages: ["Python"]
  technologies: ["Git", "GitLab", "GitLab CI"]
  competences:
    logiciel: ["Tkinter", "OpenCV"]
members: ["Micky MARI", "Ethan FACCA", "Vincent BRUNEAU"]
link: "https://gitlab.emi.u-bordeaux.fr/etfacca/videotracker_g8"
cover: "../../assets/projets/videotracker/cover.png"
galerie:
  - src: "../../assets/projets/videotracker/cover.png"
    alt: "Pointage de la position d'une bille"
  - src: "../../assets/projets/videotracker/galerie1.png"
    alt: "Placement du repère"
  - src: "../../assets/projets/videotracker/galerie2.png"
    alt: "Graphe de la hauteur en fonction du temps"
---

VideoTracker est une application de pointage vidéo pour les TP de physique. On ouvre une vidéo, on fixe une échelle et un repère, puis chaque clic relève la position de l'objet et passe à l'image suivante.

Les mesures s'affichent sous forme de graphes (position et vitesse) et s'exportent en CSV.

Sur ce projet à trois, je me suis chargé du module vidéo (lecture avec OpenCV, mise à l'échelle, gestion du temps) et de l'intégration continue. Ethan a réalisé l'essentiel de l'interface et du contrôleur, et Vincent la plupart des tests.

Le dépôt est sur le GitLab de l'université : le lien demande une connexion.
