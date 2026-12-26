---
title: "Installer sur Mac"
group: "Commencer"
---

> Séance n'a pas encore été testée sur Mac. Ces étapes sont celles qui devraient marcher.

1. Installe [Docker Desktop](https://www.docker.com/products/docker-desktop/) et active son démarrage à l'ouverture de session.
2. Suis l'installation [sans le script](#install-linux).
3. Dans `.env`, `PUID` et `PGID` valent souvent 501 et 20. Place `MEDIA` et `CONFIG` dans ton dossier utilisateur, partagé avec Docker Desktop.
4. Empêche la mise en veille tant qu'un téléchargement doit avancer.
