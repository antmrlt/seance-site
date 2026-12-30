---
title: "Headless server on a local network"
group: "On a server"
---

In `.env`:

```sh
SEANCE_ECOUTE_RESEAU=0.0.0.0
SEANCE_ACCES_RESEAU=1
SEANCE_ADRESSE=192.168.1.20
```

Restart the stack:

```sh
docker compose up -d
```

Open `http://192.168.1.20:7911` and sign in with an account. If none exists yet, Séance has you create the administrator and asks for the 8-digit access code. To print it:

```sh
docker compose exec seance node serveur/docker/code.js
```

The connection isn't encrypted: use it on a trusted local network only, never over the internet.

To manage everything remotely, logins included, use `ssh -L 7900:127.0.0.1:7900 user@server`. Keep port 7900 on `127.0.0.1`: it isn't encrypted.
