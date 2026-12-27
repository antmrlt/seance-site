---
title: "Téléphone et autres PC"
group: "Utiliser"
---

Sur le PC où tourne Séance, ouvre **Paramètres**, partie **Réseau et appareils**, et active l'interrupteur « Autres appareils ». Avec l'autre appareil, scanne le QR code ou ouvre `http://seance.local`, puis saisis le code à 8 chiffres.

Les deux appareils doivent être sur le même réseau, et Windows doit le classer comme « privé ». Il faut un iPhone, un Android 12 ou plus récent, un PC Windows ou un Mac. Sinon, utilise l'adresse en chiffres affichée en dessous.

Si un autre programme occupe le port 80, l'adresse devient `http://seance.local:7911`. Avec Docker, ce nom n'est pas annoncé : mets celui de ton serveur dans `SEANCE_ADRESSE`.

> Cette liaison n'est pas chiffrée. Ne l'active que sur un réseau de confiance. Couper l'accès ferme les ports et oublie les appareils.
