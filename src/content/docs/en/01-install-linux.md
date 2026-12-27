---
title: "Install on Linux / Docker"
group: "Get started"
---

Everything runs in containers: Séance, qBittorrent, Prowlarr, Radarr and Sonarr. You need Docker 28 or later with `docker compose`, on an x86-64 or 64-bit ARM processor.

```sh
git clone https://github.com/antmrlt/seance.git && bash seance/installation/installer.sh
```

The script prints a link. Open it and answer in your browser:

- the folder for your films and series;
- Jellyfin, if you want to watch on a TV;
- a domain name, if you want to reach Séance over the internet;
- the VPN, if you have one.

It then writes the configuration to `.env` and starts the containers. The first start takes a few minutes, while Séance's image is built and the others download. Keep the terminal open until it finishes.

> The setup page only listens on `127.0.0.1`. On a remote server, the script gives you the `ssh -L` command to run on your own computer to open it.

Prefer to answer in the terminal? Say no to the first question, or add `--terminal`. Every option is listed in [Script options](#script-options). The script itself speaks French only for now.

### Without the script

```sh
git clone https://github.com/antmrlt/seance.git && cd seance
cp .env.example .env
docker compose up -d
```

In `.env`, set `PUID` and `PGID` to what `id -u` and `id -g` print. The other settings are in [.env variables](#env-variables).
