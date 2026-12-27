---
title: "Installer sous Linux / Docker"
group: "Commencer"
---

Tout tourne dans des conteneurs : Séance, qBittorrent, Prowlarr, Radarr et Sonarr. Il te faut Docker 28 ou plus récent avec `docker compose`, sur un processeur x86-64 ou ARM 64 bits.

```sh
git clone https://github.com/antmrlt/seance.git && bash seance/installation/installer.sh
```

Le script affiche un lien. Tu l'ouvres, et tu réponds dans le navigateur :

- le dossier de tes films et séries ;
- Jellyfin, si tu veux regarder sur une télé ;
- un nom de domaine, si tu veux y accéder par Internet ;
- le VPN, si tu en as un.

Il écrit ensuite la configuration dans `.env` et démarre les conteneurs. Le premier démarrage prend quelques minutes, le temps de construire l'image de Séance et de télécharger les autres. Laisse le terminal ouvert jusqu'à la fin.

> La page de réglage n'écoute que sur `127.0.0.1`. Sur un serveur distant, le script te donne la commande `ssh -L` à lancer sur ton ordinateur pour l'ouvrir.

Tu préfères répondre dans le terminal ? Dis non à la première question, ou ajoute `--terminal`. Toutes les options sont dans [Options du script](#script-options).

### Sans le script

```sh
git clone https://github.com/antmrlt/seance.git && cd seance
cp .env.example .env
docker compose up -d
```

Dans `.env`, mets dans `PUID` et `PGID` ce que répondent `id -u` et `id -g`. Les autres réglages sont dans [Variables de .env](#env-variables).
