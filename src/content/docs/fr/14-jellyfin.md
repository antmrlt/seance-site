---
title: "Jellyfin"
group: "Options"
---

[Jellyfin](https://jellyfin.org) sert à regarder tes films sur une télé ou un téléphone. Il s'installe avec Docker : le script te le propose, ou relance-le avec `--jellyfin`.

1. Ouvre `http://127.0.0.1:8096` et crée tout de suite le compte administrateur : Jellyfin le donne au premier venu. Il est distinct de ceux de Séance.
2. Ajoute deux bibliothèques : `/data/films` et `/data/series`.

Jellyfin lit tes films sans pouvoir les modifier. Séance nomme les dossiers comme il le conseille. Pour des séries ajoutées avant, utilise « Ranger les séries pour Jellyfin » dans les [paramètres](#settings), partie **Téléchargements**.

Au départ, Jellyfin n'est joignable que depuis la machine. Pour l'ouvrir à ton réseau, relance le script avec `--jellyfin-reseau`. Avec un nom de domaine, il reste fermé : passe par un tunnel SSH.

```sh
ssh -L 8096:127.0.0.1:8096 utilisateur@serveur
```
