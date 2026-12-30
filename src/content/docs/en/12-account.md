---
title: "Accounts"
group: "Use Séance"
---

Séance asks you to sign in everywhere, even on the PC it runs on. Each account has a name, and signs in with:

- a password of at least 12 characters;
- or a passkey: your device's fingerprint, face or PIN. It needs the server's HTTPS address. On the PC, open `http://localhost:7900` instead of `127.0.0.1`.

As long as there is only one account, the name is optional when signing in.

You can also require a code from your phone (Google Authenticator, 2FAS, Aegis). Do this if Séance is open to the internet. When you turn it on, ten backup codes are shown: keep them, each works once.

The **My account** section of the settings is also where you change the password, sign out a device and read the sign-in log.

### Several accounts

The first account created is the administrator. Only it changes the settings, the sources and the accounts. It adds the others in **Settings**, under **Accounts**, with “Add an account”.

The other accounts search, request and download. They can only change the titles they alone asked for. For each one, the administrator chooses where its downloads go:

| Choice | What it does |
|---|---|
| On the server | What it adds stays on the server, for everyone. It can also choose [“Download here”](#download), title by title |
| On their device | Docker only. The server downloads the film, sends it to their browser, then deletes it. What was already on the server stays there |

“Edit” changes that choice, or gives a new password to an account that forgot it: it is then signed out everywhere, and its phone code and passkeys are removed. “Remove” deletes the account, but not what it asked for.

### Lost password

If another account lost its password, the administrator gives it a new one. If it's the administrator's, this command deletes all accounts so you can create a new one. Your films and settings stay as they are.

With Docker:

```sh
docker compose exec seance node serveur/compte/secours.js effacer
```

On Windows:

```powershell
& "$env:LOCALAPPDATA\Seance\node\node.exe" "$env:LOCALAPPDATA\Seance\app\serveur\compte\secours.js" effacer
```
