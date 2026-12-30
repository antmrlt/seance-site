---
title: "How it works"
group: "Reference"
---

| Program | Role | Port |
|---|---|---|
| Séance | The only window you open | 7900 |
| Radarr | Films | 7878 |
| Sonarr | Series | 8989 |
| Prowlarr | Searching your sources | 9696 |
| qBittorrent | Downloading | 8090 |
| SRT Merger | Subtitles | none |

When you add a film:

1. Radarr looks for a version in Prowlarr's sources and sends it to qBittorrent.
2. Once downloaded, the film is filed in a “Title (Year)” folder. A series goes in “Title (Year)”, with a “Season 01” folder for each season.
3. SRT Merger finds the subtitles, syncs them to the voices and puts them in the MKV file.

If you changed a setting yourself in one of these programs, Séance doesn't overwrite it.
