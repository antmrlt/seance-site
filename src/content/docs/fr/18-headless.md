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

Relance la pile :

```sh
docker compose up -d
```

Ouvre `http://192.168.1.20:7911` et connecte-toi avec un compte. S'il n'en existe aucun, Séance te fait créer l'administrateur et demande le code d'accès à 8 chiffres. Pour l'afficher :

```sh
docker compose exec seance node serveur/docker/code.js
```

La liaison n'est pas chiffrée : réseau local de confiance seulement, jamais sur Internet.

Pour tout gérer à distance, identifiants compris, passe par `ssh -L 7900:127.0.0.1:7900 utilisateur@serveur`. Garde le port 7900 sur `127.0.0.1` : il n'est pas chiffré.
