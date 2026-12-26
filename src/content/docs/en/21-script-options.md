---
title: "Script options"
group: "Reference"
---

Running the script again is safe: it offers your previous answers and keeps the other settings in `.env`. If it removes Jellyfin or Caddy, your films stay where they are.

| Option | What it does |
|---|---|
| `--navigateur` | Asks the questions in the browser, without checking first |
| `--terminal` | Asks the questions in the terminal |
| `--media FOLDER` | Folder for films and series |
| `--jellyfin`, `--sans-jellyfin` | Installs or removes Jellyfin |
| `--jellyfin-reseau`, `--jellyfin-local` | Opens Jellyfin to the local network, or keeps it on the machine |
| `--domaine NAME` | Opens Séance to the internet at this address |
| `--local` | No domain name |
| `--relais NAME` | Chooses what handles HTTPS: `caddy`, `nginx` or `bunkerweb` |
| `--brancher` | Adds Séance to the running BunkerWeb without asking |
| `--vpn`, `--sans-vpn` | Sends qBittorrent through Proton VPN, or removes it |
| `--vpn-fichier FILE` | The same, with the key from the WireGuard file |
| `-y`, `--oui` | No questions: keeps your current answers, or the defaults |
| `-h`, `--aide` | Shows the help |
