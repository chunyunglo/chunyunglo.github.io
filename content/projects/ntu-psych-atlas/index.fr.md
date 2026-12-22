---
title: "Atlas de la psychologie : un guide non officiel du département"
date: 2026-12-13
description: "Site étudiant non officiel qui rassemble chaque jour les enseignants, les cours, les annonces et les informations du campus du département de psychologie de l’Université nationale de Taïwan."
slug: ntu-psych-atlas
keywords:
- psychologie
- "Université nationale de Taïwan"
- "département de psychologie"
- "non officiel"
- enseignants
- cours
coverAlt: "Page d’accueil de l’Atlas de la psychologie"
---
[Visiter l’Atlas de la psychologie](https://ntu-psych-atlas.pages.dev/fr/) · [Code source sur GitHub](https://github.com/chunyunglo/ntu-psych-atlas)

L’Atlas de la psychologie de l’Université nationale de Taïwan est un site non officiel que je développe et maintiens de façon indépendante. Il permet aux étudiants et aux candidats de trouver au même endroit des informations complètes sur le département de psychologie, sans passer sans cesse du site du département au catalogue des cours et aux pages des services de l’université. Ce projet étudiant n’est pas affilié au département, dont le site officiel reste la référence.

## Pourquoi ce site

Les informations sur le département sont réparties entre de nombreux sites : les enseignants et les annonces figurent sur celui du département, l’offre de cours dans le catalogue, les cours obligatoires auprès du service des affaires académiques, les bourses et les événements sur les pages d’autres services. Pour organiser ses études, trouver une direction de recherche ou préparer une candidature, il faut souvent ouvrir plusieurs de ces sites à la fois.

## Ce que propose le site

- **Enseignants** : l’ensemble du corps enseignant classé par domaine de recherche, avec les thèmes de recherche, les laboratoires et les cours assurés.
- **Cours et parcours d’études** : l’offre de cours actuelle, les cours obligatoires par promotion et pour les programmes de deuxième et troisième cycles, et des parcours qui mènent des bases communes aux projets avancés de chaque domaine.
- **Actualités et annonces** : les annonces, conférences et distinctions du département, avec leurs catégories officielles et leurs titres d’origine.
- **Informations du campus** : le tableau d’affichage de l’université, les actualités de la faculté des sciences, les bourses et les principales échéances.
- **Site multilingue** : les pages sont disponibles en chinois, en anglais et dans plusieurs autres langues, dont le français.

![Page des cours et des parcours](paths.jpg)

## Fonctionnement

Le site se met à jour sans maintenance manuelle. Des robots d’indexation en Python collectent chaque jour le site du département, le catalogue des cours et les annonces du campus. Une fois les tests automatisés réussis, un site statique est généré puis déployé sur Cloudflare Pages par des tâches planifiées GitHub Actions. Les données sur les cours et les cours obligatoires sont actualisées chaque semaine. Le site est également optimisé pour les moteurs de recherche, avec une page dédiée à chaque enseignant et à chaque domaine de recherche.

## Technologies

Python, GitHub Actions, Cloudflare Pages, génération de site statique, collecte de données web et données structurées (Schema.org).
