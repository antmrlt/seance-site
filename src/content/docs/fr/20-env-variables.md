---
title: "Variables de .env"
group: "Référence"
---

Toutes sont facultatives. Après un changement, lance `docker compose up -d`.

| Variable | Rôle | Par défaut |
|---|---|---|
| `PUID`, `PGID` | Propriétaire des fichiers | `1000` |
| `TZ` | Fuseau horaire | `Europe/Paris` |
| `MEDIA` | Films, séries et téléchargements, sur un seul disque | `./media` |
| `CONFIG` | Réglages des programmes | `./config` |
| `SEANCE_PORT` | Port de Séance | `7900` |
| `QBITTORRENT_PORT` | Port de qBittorrent | `8090` |
| `PROWLARR_PORT` | Port de Prowlarr | `9696` |
| `RADARR_PORT` | Port de Radarr | `7878` |
| `SONARR_PORT` | Port de Sonarr | `8989` |
| `JELLYFIN_PORT` | Port de Jellyfin | `8096` |
| `JELLYFIN_ECOUTE` | Adresse où Jellyfin écoute. `0.0.0.0` l'ouvre au réseau local | `127.0.0.1` |
| `COMPOSE_FILE` | Les fichiers compose à réunir, séparés par `:` | `docker-compose.yml` |
| `SEANCE_DOMAINE` | Nom de domaine, pour l'accès par Internet | vide |
| `SEANCE_ADRESSE` | Adresse ou nom du serveur sur le réseau local | vide |
| `SEANCE_ACCES_RESEAU` | `1` active l'accès des autres appareils | vide |
| `SEANCE_ECOUTE_RESEAU` | `0.0.0.0` ouvre le port des autres appareils au réseau | `127.0.0.1` |
| `SEANCE_PORT_TELEPHONE` | Port des autres appareils ; `80` pour une adresse sans port, `http://seance.local` | `7911` |
| `SEANCE_SOURCES` | Adresses supplémentaires admises sur le port de Séance, séparées par une virgule | vide |
| `SEANCE_IPV6` | `false` si le noyau du serveur n'a pas l'IPv6 | `true` |
| `WIREGUARD_PRIVATE_KEY` | Clé WireGuard de Proton | vide |
| `SERVER_COUNTRIES` | Pays du serveur VPN | `Netherlands` |

Pour réunir le VPN et l'accès par Internet :

```sh
COMPOSE_FILE=docker-compose.yml:docker-compose.vpn.yml:docker-compose.internet.yml
```
