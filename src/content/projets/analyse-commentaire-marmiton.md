---
titre: "Analyse commentaire Marmiton.org"
domaine: logiciel
ordre: 2
category: "academique"
resume: "Regrouper 139 745 commentaires de recettes selon leur vocabulaire, et voir si les groupes ont un sens."
role: "Collecte, réparation des données, clustering et cartographie."
dateDebut: "13/10/2025"
dateFin: "09/12/2025"
tags: ["Data", "NLP", "Clustering", "Web Scraping", "Université"]
stack:
  langages: ["Python"]
  technologies: ["Git", "GitHub"]
  competences:
    ia:
      - "scikit-learn"
      - "pandas"
      - "numpy"
      - "plotly"
      - "TF-IDF"
      - "K-Means"
      - "PCA"
      - "NLP"
    logiciel:
      - "beautifulsoup4"
      - "selenium"
      - "requests"
members: ["Micky MARI", "Vincent BRUNEAU"]
liens:
  - type: code
    url: "https://github.com/Universite-de-Bordeaux/projet_data"
cover: "../../assets/projets/analyse-commentaire-marmiton/cover.png"
galerie:
  - src: "../../assets/projets/analyse-commentaire-marmiton/cover.png"
    alt: "Projection PCA des 139 745 commentaires, en 3 clusters"
  - src: "../../assets/projets/analyse-commentaire-marmiton/galerie1.png"
    alt: "Projection en 5 clusters présentée à la soutenance"
---

Collecte et analyse non supervisée de commentaires de recettes extraits de marmiton.org. Le jeu de données principal compte 139 745 commentaires exploitables, sur environ 20 000 recettes.

Les recettes sont listées à partir des sitemaps XML du site, puis les avis sont récupérés en parallèle avec Selenium et BeautifulSoup et stockés en JSON avec leur recette, leur auteur et leur date. Après un prétraitement lexical (stopwords français et locaux), les textes sont vectorisés par TF-IDF, regroupés par K-Means avec extraction des mots-clés de chaque cluster, et projetés en 2D par PCA sur une carte Plotly interactive.

Sur ce projet en binôme, j'ai écrit la collecte, la réparation des données, le clustering et la cartographie. Principal enseignement : les mots dominants des clusters restent très proches (« excellent », « facile », « délicieux »…), ce qui rend les groupes difficiles à interpréter.
