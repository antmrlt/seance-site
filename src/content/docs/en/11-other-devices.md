---
title: "Phone and other PCs"
group: "Use Séance"
---

On the PC that runs Séance, open **Settings**, then **Network and devices**, and turn on the “Other devices” switch. On the other device, scan the QR code or open `http://seance.local`, then sign in with your account, or with another one added under [Accounts](#account).

Both devices must be on the same network, and Windows must treat it as “private”. You need an iPhone, Android 12 or later, a Windows PC or a Mac. Otherwise, use the numeric address shown below it.

If another program uses port 80, the address becomes `http://seance.local:7911`.

With Docker, the port must also be open to the network, and the name `seance.local` isn't announced. In `.env`, then `docker compose up -d`:

```sh
SEANCE_ECOUTE_RESEAU=0.0.0.0
SEANCE_ADRESSE=192.168.1.20
```

`SEANCE_ADRESSE` is your server's address or name.

As long as no account exists, creating one from another device asks for the 8-digit access code. With Docker: `docker compose exec seance node serveur/docker/code.js`.

> This connection isn't encrypted. Only turn it on for a network you trust, and don't use a password there that you use elsewhere. Turning access off closes the ports.
