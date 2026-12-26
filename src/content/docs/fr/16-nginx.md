---
title: "Avec nginx"
group: "Sur un serveur"
---

Si nginx est déjà là, ou si les ports 80 et 443 sont pris, le script n'installe pas Caddy. Il écrit une configuration dans `config/nginx/seance.conf` et affiche les commandes à lancer : la copie, la vérification, puis `certbot` pour le certificat. Il ne modifie pas ton nginx lui-même.

À la main, les étapes sont en tête de `docker/nginx.conf`, avec `docker-compose.nginx.yml` à la place de `docker-compose.internet.yml`.
