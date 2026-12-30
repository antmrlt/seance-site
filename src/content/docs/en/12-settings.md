---
title: "Settings"
group: "Use Séance"
---

The button at the top right opens the settings. They come in eight parts:

| Part | What you set there |
|---|---|
| Downloads | The version Séance picks, the top speed, folders, disk space |
| Display | Séance's language, the rating shown first, file names |
| Languages and subtitles | [The subtitles to add and the tracks to keep](#languages) |
| Network and devices | [The VPN](#vpn) and [access for other devices](#other-devices) |
| How it works | Nothing: it shows which program does what, and whether it's running |
| Services | [The programs' status](#services) |
| Accounts | [The other accounts and their rights](#account) |
| My account | [The password, passkeys and signed-in devices](#account) |

An account that isn't the administrator only sees **Downloads**, **Display** and **My account**, and only sets what applies to its own device there: the version picked, Séance's language and the rating.

### Séance's language

The interface comes in French, English, Spanish and German. The choice applies to the device you're using.

### Folders

On Windows, “Change” picks the folder for films or the one for series: by browsing your disks, or by typing its path. A folder that doesn't exist is created. “Also move the films already there” has Radarr or Sonarr move the old ones. Otherwise, they stay where they are, and Séance still sees them.

With Docker, the media folder is set with the [install script](#script-options).

If your series aren't organised the way Jellyfin recommends, “Organise series for Jellyfin” has Sonarr add the year to each series' folder and number the seasons “Season 01”.

### File names

“Title only” removes everything else from the file names. “Titles in French” also changes the titles in Séance. Radarr then renames the films you already have, once you confirm.

### Disk space

A finished download stays on the disk to be shared, even once the film is filed. “Free up” deletes these downloads and stops sharing them. Your films aren't touched.

“Delete downloads once filed” does it on its own, a few minutes after filing. It starts off, because some private sites require you to keep sharing.
