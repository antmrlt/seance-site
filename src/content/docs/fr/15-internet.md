---
title: "Ouvrir sur Internet"
group: "Sur un serveur"
---

Il te faut un serveur Linux avec Docker, un nom de domaine qui pointe vers lui et les ports 80 et 443 ouverts. Ajoute UDP 443 si tu veux HTTP/3.

```sh
bash installation/installer.sh --domaine films.exemple.fr
```

[Caddy](https://caddyserver.com) obtient le certificat HTTPS et le renouvelle. Le script s'arrête si un autre programme tient déjà les ports 80 ou 443. Ouvre ensuite `https://films.exemple.fr`, saisis le code d'installation et crée ton compte administrateur. Les autres comptes, ajoutés dans la partie [Comptes](#account), entrent par la même adresse.

À la main, mets ceci dans `.env`, puis lance `docker compose up -d` :

```sh
COMPOSE_FILE=docker-compose.yml:docker-compose.internet.yml
SEANCE_DOMAINE=films.exemple.fr
```

Seule la page de connexion est joignable. qBittorrent, Prowlarr, Radarr et Sonarr restent sur `127.0.0.1`. Pour ouvrir leurs pages, passe par un tunnel SSH :

```sh
ssh -L 7900:127.0.0.1:7900 -L 7878:127.0.0.1:7878 utilisateur@serveur
```

> Vérifie que ton hébergeur accepte le torrent. Beaucoup l'interdisent, ou suspendent le serveur à la première plainte.

Séance ne protège pas le serveur lui-même. Connecte-toi en SSH par clé uniquement, active les mises à jour automatiques du système et sauvegarde le dossier `config`.
