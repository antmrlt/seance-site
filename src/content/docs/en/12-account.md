---
title: "Your account"
group: "Use Séance"
---

Séance asks you to sign in everywhere, even on the PC it runs on. There is one account. You sign in with:

- a password of at least 12 characters;
- or a passkey: your device's fingerprint, face or PIN. It needs the server's HTTPS address. On the PC, open `http://localhost:7900` instead of `127.0.0.1`.

You can also require a code from your phone (Google Authenticator, 2FAS, Aegis). Do this if Séance is open to the internet. When you turn it on, ten backup codes are shown: keep them, each works once.

The **Account** section of the settings is also where you change the password, sign out a device and read the sign-in log.

### Lost password

This command deletes the account so you can create a new one. Your films and settings stay as they are.

With Docker:

```sh
docker compose exec seance node serveur/compte/secours.js effacer
```

On Windows:

```powershell
& "$env:LOCALAPPDATA\Seance\node\node.exe" "$env:LOCALAPPDATA\Seance\app\serveur\compte\secours.js" effacer
```
