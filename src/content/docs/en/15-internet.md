---
title: "Open to the internet"
group: "On a server"
---

You need a Linux server with Docker, a domain name that points to it, and ports 80 and 443 open. Add UDP 443 if you want HTTP/3.

```sh
bash installation/installer.sh --domaine films.example.com
```

[Caddy](https://caddyserver.com) gets the HTTPS certificate and renews it. The script stops if another program already holds port 80 or 443. Then open `https://films.example.com`, enter the setup code and create your administrator account. The other accounts, added under [Accounts](#account), sign in at the same address.

By hand, put this in `.env`, then run `docker compose up -d`:

```sh
COMPOSE_FILE=docker-compose.yml:docker-compose.internet.yml
SEANCE_DOMAINE=films.example.com
```

Only the sign-in page can be reached. qBittorrent, Prowlarr, Radarr and Sonarr stay on `127.0.0.1`. To open their pages, use an SSH tunnel:

```sh
ssh -L 7900:127.0.0.1:7900 -L 7878:127.0.0.1:7878 user@server
```

> Check that your host allows torrents. Many forbid them, or suspend the server at the first complaint.

Séance doesn't protect the server itself. Sign in over SSH with a key only, turn on automatic system updates and back up the `config` folder.
