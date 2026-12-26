---
title: "Install on a Mac"
group: "Get started"
---

> Séance hasn't been tested on a Mac yet. These are the steps that should work.

1. Install [Docker Desktop](https://www.docker.com/products/docker-desktop/) and have it start when you log in.
2. Follow the install [without the script](#install-linux).
3. In `.env`, `PUID` and `PGID` are often 501 and 20. Put `MEDIA` and `CONFIG` in your user folder, shared with Docker Desktop.
4. Keep the Mac awake while a download is running.
