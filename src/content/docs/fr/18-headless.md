---
title: "Serveur sans écran, en réseau local"
group: "Sur un serveur"
---

Dans `.env` :

```sh
SEANCE_ECOUTE_RESEAU=0.0.0.0
SEANCE_ACCES_RESEAU=1
SEANCE_ADRESSE=192.168.1.20
```

Relance la pile et affiche le code à 8 chiffres :

```sh
docker compose up -d
docker compose exec seance node serveur/docker/code.js
```

Ouvre `http://192.168.1.20:7911` et saisis-le. La liaison n'est pas chiffrée : réseau local de confiance seulement, jamais sur Internet.

Pour tout gérer à distance, identifiants compris, passe par `ssh -L 7900:127.0.0.1:7900 utilisateur@serveur`. Garde le port 7900 sur `127.0.0.1` : il n'est pas chiffré.
