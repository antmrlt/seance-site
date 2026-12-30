---
title: "Regarder maintenant"
group: "Utiliser"
---

Sur la fiche d'un film, « Regarder maintenant » lance la lecture pendant le téléchargement, sur un ordinateur comme sur un téléphone. Pour un film déjà là, le bouton s'appelle « Regarder ».

1. Séance prend la version la mieux partagée que ton profil accepte : du 1080p en H.264 de préférence, jamais du 4K ou du HEVC s'il y a mieux pour la lecture. Si le film est déjà en route, il garde ce téléchargement.
2. qBittorrent télécharge le film dans l'ordre, le début et la fin d'abord.
3. Le lecteur montre l'avance, la vitesse et le nombre de sources, puis démarre quand l'avance suffit pour aller jusqu'au bout sans s'arrêter. « Lancer quand même » démarre plus tôt, au risque de pauses.

Une fois fini, le film rejoint ta bibliothèque comme d'habitude. Depuis la page Découvrir, il y est ajouté dès qu'une version est prise.

### Les séries

Sur la fiche d'une série, chaque épisode diffusé a un bouton « Regarder ». Un épisode déjà là se lit depuis son fichier. Sinon :

1. Si l'épisode est déjà en route, seul ou dans un pack de saison, Séance reprend ce téléchargement.
2. Sinon, Séance demande à Sonarr les versions de l'épisode et prend la mieux partagée. Un épisode seul partagé par au moins cinq sources passe toujours avant un pack : un pack pèse dix fois plus. Si l'épisode seul est trop peu partagé et que la saison est entièrement diffusée, les packs de la saison sont aussi regardés. Seul cet épisode devient suivi, comme avec « Télécharger ».
3. Dans un pack, Séance trouve le fichier de l'épisode d'après son nom (S01E03, S01E02E03, 1x03), sans les extraits ni les bonus, et le met en priorité maximale dans qBittorrent. Les autres fichiers restent en priorité normale : le pack se termine ensuite et Sonarr range toute la saison.

Une série pas encore dans ta liste y est ajoutée avec ce seul épisode. Si aucune version ne convient, elle en est retirée.

À la moitié d'un épisode, Séance prépare le suivant : sa version est prise s'il n'est ni là ni en route. Pendant les 45 dernières secondes, « Épisode suivant » apparaît en haut à droite ; à la fin, il se lance tout seul après dix secondes, sauf si tu choisis « Annuler ».

### Sur un téléphone

La vidéo passe par ffmpeg, qui la découpe en petits morceaux (HLS). Elle est recopiée telle quelle si elle est en H.264 avec un son AAC, et convertie sinon : en 720p sur un téléphone, en 1080p au plus ailleurs. Les commandes sont celles du navigateur, plein écran compris.

Si l'écran reste éteint plus de cinq minutes, le serveur arrête la lecture. Au retour, elle reprend à peu près où tu en étais.

### Ce qu'il faut

- ffmpeg. Il est dans l'image Docker. Sous Windows, il arrive avec les sous-titres (page **Services**), ou se règle dans `donnees\config.json` avec `ffmpeg` et `ffprobe`. Sans lui, le bouton explique ce qui manque.
- qBittorrent connecté dans Séance, pour un film ou un épisode qui se télécharge.
- Une connexion qui suit : un film en 1080p demande en général 1 à 2 Mo/s.

Chaque compte a une lecture à la fois, le serveur trois au plus, et une seule conversion à la fois : c'est ce qu'un petit processeur tient sans saccades. Un compte qui ne gère pas le film ne peut pas en lancer le téléchargement, mais peut regarder ce qui arrive déjà. Un épisode qui manque, lui, peut être lancé par tout le monde, comme « Relancer ».

Les morceaux préparés vont dans le dossier temporaire du système (`/tmp` du conteneur avec Docker) et sont effacés quand tu fermes le lecteur. Une lecture recopiée y prend à peu près la taille du film. Pour un autre dossier : `dossierLecture` dans `config.json`.
