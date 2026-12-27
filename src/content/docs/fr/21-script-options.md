---
title: "Options du script"
group: "Référence"
---

Relancer le script est sans danger : il propose tes réponses précédentes et garde les autres réglages de `.env`. S'il retire Jellyfin ou Caddy, tes films ne bougent pas.

Dès que tu donnes une réponse en option, les autres questions se posent dans le terminal.

| Option | Effet |
|---|---|
| `--navigateur` | Pose les questions dans le navigateur, sans demander |
| `--terminal` | Pose les questions dans le terminal |
| `--media DOSSIER` | Dossier des films et séries |
| `--jellyfin`, `--sans-jellyfin` | Installe ou retire Jellyfin |
| `--jellyfin-reseau`, `--jellyfin-local` | Ouvre Jellyfin au réseau local (sans nom de domaine seulement), ou le garde sur la machine |
| `--domaine NOM` | Ouvre Séance sur Internet à cette adresse |
| `--local` | Pas de nom de domaine |
| `--vpn`, `--sans-vpn` | Fait passer qBittorrent par Proton VPN, ou le retire |
| `--vpn-fichier FICHIER` | La même chose, avec la clé du fichier WireGuard |
| `-y`, `--oui` | Aucune question : garde les réponses actuelles, sinon celles par défaut |
| `-h`, `--aide` | Affiche l'aide |
