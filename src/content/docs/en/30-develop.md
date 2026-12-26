---
title: "Develop"
group: "Help"
---

You need Node 22 or later. The server has no dependencies, and the interface uses React.

```sh
npm install
npm run demo
```

The demo runs at `http://127.0.0.1:7901`, with made-up data.

| Command | What it does |
|---|---|
| `npm test` | Runs the tests, with stand-in services |
| `npm run dev` | Reloads the interface on each change, alongside the demo |
| `npm run build` | Compiles `app/` into `interface/` |
| `npm run paquet` | Builds the `.exe` and `.zip` for Windows |

| Folder | Contents |
|---|---|
| `app/` | The interface |
| `serveur/` | The local server |
| `installation/` | The Windows and Linux installers |
| `docker/` | The Docker image, Caddy and nginx |
| `outils/` | Subtitles, with SRT Merger |
| `test/` | Tests and stand-in services |
