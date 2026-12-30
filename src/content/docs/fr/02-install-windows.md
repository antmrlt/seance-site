---
title: "Installer sous Windows"
group: "Commencer"
---

Il te faut Windows 10 ou 11 en 64 bits, et git. Dans un terminal :

```powershell
git clone https://github.com/antmrlt/seance.git
seance\installation\installer.cmd
```

L'installeur n'a pas besoin des droits d'administrateur. Il fait tout ceci :

1. il copie Séance dans `%LOCALAPPDATA%\Seance` ;
2. il télécharge un Node.js réservé à Séance et vérifie son empreinte ;
3. il reprend les réglages d'une installation précédente ;
4. il ajoute une icône sur le Bureau et dans le menu Démarrer, et lance Séance avec Windows ;
5. il ouvre Séance. Pendant que tu crées ton compte, elle installe et relie les autres programmes.

Windows demande une autorisation pour qBittorrent, qui s'installe dans Program Files. Séance le démarre caché, avec son icône près de l'horloge.

Les films et les séries vont dans `C:\Media`. Pour les ranger ailleurs, ouvre **Paramètres**, partie **Téléchargements**, puis « Dossiers ». Tu choisis un dossier pour les films et un pour les séries, et Radarr et Sonarr y déplacent ce qui est déjà là si tu le veux.

Pour déplacer aussi le dossier des téléchargements, relance l'installeur avec `-Media`. Ce dossier remplace alors ceux choisis dans Séance :

```powershell
seance\installation\installer.cmd -Media D:\Media
```

### Sur un PC sans git

Depuis une machine qui a le dépôt et Node 22, `npm install` puis `npm run paquet` fabriquent un `.exe` et un `.zip` dans `dist`. Lance l'exécutable sur l'autre PC, ou décompresse le zip et double-clique sur `Installer Seance.cmd`.
