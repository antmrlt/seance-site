---
title: "Ton compte"
group: "Utiliser"
---

Séance demande de se connecter partout, même sur le PC où elle tourne. Il n'y a qu'un compte. Tu entres avec :

- un mot de passe de 12 caractères au moins ;
- ou une clé d'accès : l'empreinte, le visage ou le code de ton appareil. Elle demande l'adresse HTTPS du serveur. Sur le PC, ouvre `http://localhost:7900` au lieu de `127.0.0.1`.

Tu peux exiger en plus un code du téléphone (Google Authenticator, 2FAS, Aegis). C'est conseillé si Séance est ouverte sur Internet. À l'activation, dix codes de secours s'affichent : garde-les, chacun sert une fois.

La partie **Compte** des paramètres sert aussi à changer le mot de passe, à déconnecter un appareil et à lire le journal des connexions.

### Mot de passe perdu

Cette commande efface le compte pour en créer un nouveau. Tes films et tes réglages ne bougent pas.

Avec Docker :

```sh
docker compose exec seance node serveur/compte/secours.js effacer
```

Sous Windows :

```powershell
& "$env:LOCALAPPDATA\Seance\node\node.exe" "$env:LOCALAPPDATA\Seance\app\serveur\compte\secours.js" effacer
```
