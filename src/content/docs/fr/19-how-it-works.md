---
title: "Comment ça marche"
group: "Référence"
---

| Programme | Rôle | Port |
|---|---|---|
| Séance | La seule fenêtre à ouvrir | 7900 |
| Radarr | Les films | 7878 |
| Sonarr | Les séries | 8989 |
| Prowlarr | La recherche dans tes sources | 9696 |
| qBittorrent | Le téléchargement | 8090 |
| SRT Merger | Les sous-titres | aucun |

Quand tu ajoutes un film :

1. Radarr cherche une version dans les sources de Prowlarr et l'envoie à qBittorrent.
2. Une fois téléchargé, le film est rangé dans un dossier « Titre (Année) ». Une série va dans « Titre (Année) », avec un dossier « Season 01 » par saison.
3. SRT Merger trouve les sous-titres, les cale sur la voix et les met dans le fichier MKV.

Si tu as changé toi-même un réglage dans un de ces programmes, Séance ne l'écrase pas.
