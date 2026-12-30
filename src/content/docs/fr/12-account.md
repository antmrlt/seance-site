---
title: "Les comptes"
group: "Utiliser"
---

Séance demande de se connecter partout, même sur le PC où elle tourne. Chaque compte a un nom, et entre avec :

- un mot de passe de 12 caractères au moins ;
- ou une clé d'accès : l'empreinte, le visage ou le code de ton appareil. Elle demande l'adresse HTTPS du serveur. Sur le PC, ouvre `http://localhost:7900` au lieu de `127.0.0.1`.

Tant qu'il n'y a qu'un compte, le nom est facultatif à la connexion.

Tu peux exiger en plus un code du téléphone (Google Authenticator, 2FAS, Aegis). C'est conseillé si Séance est ouverte sur Internet. À l'activation, dix codes de secours s'affichent : garde-les, chacun sert une fois.

La partie **Mon compte** des paramètres sert aussi à changer le mot de passe, à déconnecter un appareil et à lire le journal des connexions.

### Plusieurs comptes

Le premier compte créé est l'administrateur. Lui seul touche aux réglages, aux sources et aux comptes. Il ajoute les autres dans **Paramètres**, partie **Comptes**, avec « Ajouter un compte ».

Les autres comptes cherchent, demandent et téléchargent. Ils ne changent que les titres qu'ils ont été seuls à demander. Pour chacun, l'administrateur choisit où vont ses téléchargements :

| Choix | Effet |
|---|---|
| Sur le serveur | Ce qu'il ajoute reste sur le serveur, pour tout le monde. Il peut aussi choisir [« Télécharger ici »](#download), titre par titre |
| Sur son appareil | Docker seulement. Le serveur télécharge le film, l'envoie à son navigateur, puis le supprime. Ce qui était déjà sur le serveur y reste |

« Modifier » change ce choix, ou donne un nouveau mot de passe à un compte qui l'a oublié : il est alors déconnecté partout, et son code du téléphone et ses clés d'accès sont retirés. « Retirer » supprime le compte, mais pas ce qu'il a demandé.

### Mot de passe perdu

Si c'est celui d'un autre compte, l'administrateur lui en donne un nouveau. Si c'est celui de l'administrateur, cette commande efface tous les comptes pour en créer un nouveau. Tes films et tes réglages ne bougent pas.

Avec Docker :

```sh
docker compose exec seance node serveur/compte/secours.js effacer
```

Sous Windows :

```powershell
& "$env:LOCALAPPDATA\Seance\node\node.exe" "$env:LOCALAPPDATA\Seance\app\serveur\compte\secours.js" effacer
```
