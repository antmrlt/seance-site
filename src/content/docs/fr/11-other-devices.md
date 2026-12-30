---
title: "Téléphone et autres PC"
group: "Utiliser"
---

Sur le PC où tourne Séance, ouvre **Paramètres**, partie **Réseau et appareils**, et active l'interrupteur « Autres appareils ». Avec l'autre appareil, scanne le QR code ou ouvre `http://seance.local`, puis connecte-toi avec ton compte, ou avec un autre ajouté dans la partie [Comptes](#account).

Les deux appareils doivent être sur le même réseau, et Windows doit le classer comme « privé ». Il faut un iPhone, un Android 12 ou plus récent, un PC Windows ou un Mac. Sinon, utilise l'adresse en chiffres affichée en dessous.

Si un autre programme occupe le port 80, l'adresse devient `http://seance.local:7911`.

Avec Docker, le port doit aussi être ouvert au réseau, et le nom `seance.local` n'est pas annoncé. Dans `.env`, puis `docker compose up -d` :

```sh
SEANCE_ECOUTE_RESEAU=0.0.0.0
SEANCE_ADRESSE=192.168.1.20
```

`SEANCE_ADRESSE` est l'adresse ou le nom de ton serveur.

Tant qu'aucun compte n'existe, celui qu'on crée depuis un autre appareil demande le code d'accès à 8 chiffres. Avec Docker : `docker compose exec seance node serveur/docker/code.js`.

> Cette liaison n'est pas chiffrée. Ne l'active que sur un réseau de confiance, et n'y utilise pas un mot de passe qui sert ailleurs. Couper l'accès ferme les ports.
