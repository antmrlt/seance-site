---
title: "Avec BunkerWeb"
group: "Sur un serveur"
---

Si [BunkerWeb](https://www.bunkerweb.io) sert déjà une autre application, Séance passe par lui, sur son propre nom. Un sous-domaine avec un enregistrement A suffit.

Le script le reconnaît et prépare un `docker-compose.override.yml`. Avec ton accord, il le pose à côté du compose de BunkerWeb et recrée ses conteneurs : l'autre site est coupé un court instant. Pour revenir en arrière, supprime ce fichier et relance `docker compose up -d` dans ce dossier.

> N'ajoute pas d'enregistrement AAAA si le réseau Docker de BunkerWeb n'a pas l'IPv6. Tous les visiteurs en IPv6 auraient la même adresse, et les essais ratés de l'un bloqueraient les autres.
