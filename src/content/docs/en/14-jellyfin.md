---
title: "Jellyfin"
group: "Options"
---

[Jellyfin](https://jellyfin.org) lets you watch your films on a TV or phone. It installs with Docker: the script offers it, or run it again with `--jellyfin`.

1. Open `http://127.0.0.1:8096` and create the administrator account right away: Jellyfin gives it to whoever comes first. It is separate from your Séance accounts.
2. Add two libraries: `/data/films` and `/data/series`.

Jellyfin reads your films without being able to change them. Séance names the folders the way it recommends. For series added earlier, use “Organise series for Jellyfin” in [Settings](#settings), under **Downloads**.

At first, Jellyfin can only be reached from the machine itself. To open it to your network, run the script again with `--jellyfin-reseau`. With a domain name, it stays closed: use an SSH tunnel.

```sh
ssh -L 8096:127.0.0.1:8096 user@server
```
