---
title: "Paramètres"
group: "Utiliser"
---

Le bouton en haut à droite ouvre les paramètres. Ils sont rangés en huit parties :

| Partie | Ce qu'on y règle |
|---|---|
| Téléchargements | La version que Séance choisit, la vitesse maximale, les dossiers, l'espace disque |
| Affichage | La langue de Séance, la note affichée en premier, les noms des fichiers |
| Langues et sous-titres | [Les sous-titres à ajouter et les pistes à garder](#languages) |
| Réseau et appareils | [Le VPN](#vpn) et [l'accès des autres appareils](#other-devices) |
| Schéma | Rien : il montre quel programme fait quoi, et s'il est en marche |
| Services | [L'état des programmes](#services) |
| Comptes | [Les autres comptes et leurs droits](#account) |
| Mon compte | [Le mot de passe, les clés d'accès et les appareils connectés](#account) |

Un compte qui n'est pas l'administrateur ne voit que **Téléchargements**, **Affichage** et **Mon compte**, et n'y règle que ce qui vaut pour son appareil : la version choisie, la langue de Séance et la note.

### Langue de Séance

L'interface existe en français, anglais, espagnol et allemand. Le choix vaut pour l'appareil que tu utilises.

### Dossiers

Sous Windows, « Changer » choisit le dossier des films ou celui des séries : en parcourant tes disques, ou en tapant son chemin. Un dossier qui n'existe pas est créé. « Déplacer aussi les films déjà là » fait déplacer les anciens par Radarr ou Sonarr. Sinon, ils restent où ils sont, et Séance les voit toujours.

Avec Docker, le dossier des médias se règle avec le [script d'installation](#script-options).

Si les séries ne sont pas rangées comme Jellyfin le conseille, « Ranger les séries pour Jellyfin » fait ajouter l'année au dossier de chaque série par Sonarr, et numéroter les saisons « Season 01 ».

### Noms des fichiers

« Titre seulement » retire tout le reste du nom des fichiers. « Titres en français » change aussi les titres dans Séance. Radarr renomme alors les films déjà là, après confirmation.

### Espace disque

Un téléchargement terminé reste sur le disque pour être partagé, même quand le film est rangé. « Libérer » supprime ces téléchargements et arrête leur partage. Tes films ne sont pas touchés.

« Supprimer les téléchargements une fois rangés » le fait tout seul, quelques minutes après le rangement. Il est éteint au départ, car certains sites privés exigent de partager.
