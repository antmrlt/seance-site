---
title: "Récupérer un film sur ton appareil"
group: "Utiliser"
---

Sous Windows, sur le PC où tourne Séance, un film prêt s'ouvre avec « Ouvrir le dossier ». Depuis un autre appareil, ou avec Docker, « Télécharger ici » sur la fiche d'un film ou à côté d'un épisode enregistre la vidéo sur l'appareil que tu utilises. Pour choisir le dossier, fais un clic droit, puis « Enregistrer le lien sous… ».

### Dès la demande

Avec Docker, « Télécharger ici » apparaît aussi à côté de « Ajouter », sur la fiche, sur une version, une saison ou un épisode. Le serveur télécharge le titre, l'envoie à ton navigateur dès qu'il est prêt, puis le supprime quelques minutes après l'avoir envoyé en entier.

Il ne supprime jamais ce qui était déjà là, ni ce qu'un autre compte a demandé de garder sur le serveur. Sur la fiche, l'administrateur peut aussi choisir « Le garder sur le serveur ».

### Enregistrement automatique

Avec Docker et sans Jellyfin, ce que tu demandes depuis un ordinateur s'y enregistre dès que c'est prêt. L'original reste sur le serveur.

- Un onglet Séance doit être ouvert. Sinon, l'envoi part à la réouverture.
- Seul le navigateur qui a fait la demande reçoit le fichier.
- Au deuxième fichier, le navigateur peut te demander d'autoriser les téléchargements multiples.
- Un envoi bloqué ou interrompu n'est pas relancé : utilise « Télécharger ici ».

Le réglage « Enregistrer sur cet appareil dès que c'est prêt » est dans **Paramètres**, partie **Téléchargements**. Il est éteint au départ sur les téléphones et les tablettes, et partout si Jellyfin est installé. Pour un compte dont les téléchargements vont [sur son appareil](#account), il est toujours actif, et rien ne reste sur le serveur.
