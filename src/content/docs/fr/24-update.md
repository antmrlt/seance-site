---
title: "Mettre à jour"
group: "Référence"
---

Avec Docker, dans le dossier de Séance :

```sh
git pull && docker compose pull && docker compose up -d --build
```

Sous Windows, depuis le dossier où tu as cloné le dépôt :

```powershell
git -C seance pull
seance\installation\installer.cmd
```

Tes réglages sont gardés. Les autres programmes, et le moteur Node.js de Séance sous Windows, se mettent à jour depuis la page [Services](#services).
