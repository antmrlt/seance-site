---
title: "Update"
group: "Reference"
---

With Docker, in Séance's folder:

```sh
git pull && docker compose pull && docker compose up -d --build
```

On Windows, from the folder where you cloned the repository:

```powershell
git -C seance pull
seance\installation\installer.cmd
```

Your settings are kept. The other programs, and Séance's Node.js engine on Windows, update from the [Services](#services) page.
