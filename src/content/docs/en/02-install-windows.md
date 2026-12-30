---
title: "Install on Windows"
group: "Get started"
---

You need 64-bit Windows 10 or 11, and git. In a terminal:

```powershell
git clone https://github.com/antmrlt/seance.git
seance\installation\installer.cmd
```

The installer doesn't need administrator rights. It does all of this:

1. it copies Séance to `%LOCALAPPDATA%\Seance`;
2. it downloads a Node.js reserved for Séance and checks its fingerprint;
3. it brings back the settings of a previous install;
4. it adds an icon to the desktop and the Start menu, and starts Séance with Windows;
5. it opens Séance. While you create your account, the other programs are installed and linked.

Windows asks for permission for qBittorrent, which installs to Program Files. Séance starts it hidden, with its icon near the clock.

Films and series go to `C:\Media`. To put them elsewhere, open **Settings**, under **Downloads**, then “Folders”. You choose one folder for films and one for series, and Radarr and Sonarr move what is already there if you want.

To move the downloads folder too, run the installer again with `-Media`. That folder then replaces the ones chosen in Séance:

```powershell
seance\installation\installer.cmd -Media D:\Media
```

### On a PC without git

From a machine that has the repository and Node 22, `npm install` then `npm run paquet` build an `.exe` and a `.zip` in `dist`. Run the executable on the other PC, or unzip the archive and double-click `Installer Seance.cmd`.
