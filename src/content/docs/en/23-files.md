---
title: "Where the files are"
group: "Reference"
---

### On Windows

Séance lives in `%LOCALAPPDATA%\Seance`:

| Folder | Contents |
|---|---|
| `app\` | The application |
| `node\` | Its Node.js |
| `donnees\` | Configuration, encrypted logins, and the `seance.log` and `services.log` logs |
| `lancer.cmd` | Starts Séance without a window |

### With Docker

Your films and series are in the `MEDIA` folder, and the settings in `CONFIG`. Back up `CONFIG` so you can restore everything.
