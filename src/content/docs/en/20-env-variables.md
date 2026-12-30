---
title: ".env variables"
group: "Reference"
---

They are all optional. After a change, run `docker compose up -d`.

| Variable | Role | Default |
|---|---|---|
| `PUID`, `PGID` | Owner of the files | `1000` |
| `TZ` | Time zone | `Europe/Paris` |
| `MEDIA` | Films, series and downloads, on a single disk | `./media` |
| `CONFIG` | The programs' settings | `./config` |
| `SEANCE_PORT` | Séance's port | `7900` |
| `QBITTORRENT_PORT` | qBittorrent's port | `8090` |
| `PROWLARR_PORT` | Prowlarr's port | `9696` |
| `RADARR_PORT` | Radarr's port | `7878` |
| `SONARR_PORT` | Sonarr's port | `8989` |
| `JELLYFIN_PORT` | Jellyfin's port | `8096` |
| `JELLYFIN_ECOUTE` | Address Jellyfin listens on. `0.0.0.0` opens it to the local network | `127.0.0.1` |
| `COMPOSE_FILE` | The compose files to combine, separated by `:` | `docker-compose.yml` |
| `SEANCE_DOMAINE` | Domain name, for internet access | empty |
| `SEANCE_ADRESSE` | The server's address or name on the local network | empty |
| `SEANCE_ACCES_RESEAU` | `1` turns on access for other devices | empty |
| `SEANCE_ECOUTE_RESEAU` | `0.0.0.0` opens the other devices' port to the network | `127.0.0.1` |
| `SEANCE_PORT_TELEPHONE` | Port for other devices; `80` for an address without a port, `http://seance.local` | `7911` |
| `SEANCE_SOURCES` | Extra addresses allowed on Séance's port, separated by commas | empty |
| `SEANCE_IPV6` | `false` if the server's kernel has no IPv6 | `true` |
| `WIREGUARD_PRIVATE_KEY` | Proton's WireGuard key | empty |
| `SERVER_COUNTRIES` | Country of the VPN server | `Netherlands` |

To combine the VPN and internet access:

```sh
COMPOSE_FILE=docker-compose.yml:docker-compose.vpn.yml:docker-compose.internet.yml
```
