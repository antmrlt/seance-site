export default {
  titre: 'Séance : films et séries, d’une seule fenêtre',
  description: 'Séance installe qBittorrent, Prowlarr, Radarr et Sonarr, les relie entre eux et les pilote depuis une seule fenêtre.',
  menu: { aria: 'Principale', accueil: 'Séance, accueil', docs: 'Documentation', contribuer: 'Contribuer', autre: 'English', contenu: 'Aller au contenu', pied: 'Pied de page' },
  copier: 'Copier',
  copie: 'Copié',
  echec: 'Échec',
  haut: {
    titre: ['Une commande,', 'et tout est installé.'],
    avec: 'Linux avec Docker.',
    windows: 'Installer sur Windows'
  },
  demo: {
    aria: 'Démonstration de Séance',
    pause: 'Pause',
    lecture: 'Lecture',
    chapitres: [
      ['Recherche', 'Tape un titre. Les résultats arrivent aussitôt.'],
      ['Version', 'Compare ce que tes sources proposent, puis ajoute celle que tu veux.'],
      ['Arrivée', 'Suis le film en direct : téléchargement, rangement, sous-titres. Accéléré ici.'],
      ['Prêt', 'Le film est dans ta bibliothèque, sous-titres compris.'],
      ['Découvrir', 'Parcours les titres dont on parle.'],
      ['Sous-titres', 'Règle tes langues une fois, pour tous les films suivants.'],
      ['Schéma', 'Vois quel programme fait quoi, et comment ils sont reliés.']
    ]
  },
  programmes: { installes: 'Installés et reliés par Séance', option: 'En option' },
  trajet: {
    titre: 'Du titre au film prêt',
    intro: 'Chaque programme a un seul rôle. Séance les installe et les fait travailler ensemble.',
    seance: ['Séance', 'Le seul écran, port 7900', 'Tu tapes un titre, sur ton PC ou ton téléphone. Séance passe la demande au bon programme.'],
    arr: ['Radarr et Sonarr', 'Films, port 7878. Séries, port 8989', 'Radarr s’occupe des films, Sonarr des séries et de leurs nouveaux épisodes. Ils cherchent une version selon tes réglages.'],
    prowlarr: ['Prowlarr', 'La recherche, port 9696', 'Il interroge toutes les sources que tu as ajoutées, et seulement celles-là.'],
    qbittorrent: ['qBittorrent', 'Le téléchargement, port 8090', 'Il télécharge la version retenue. Tu suis l’avancée dans Séance, avec pause et annulation.'],
    vpn: ['Proton VPN', 'En option, avec un abonnement payant', 'Tu peux télécharger sans VPN. Si tu actives Proton, qBittorrent ne passe plus que par lui : s’il se coupe, le téléchargement s’arrête au lieu de reprendre ta connexion normale.'],
    disque: ['Ton disque', 'Films et séries', 'Chaque film est rangé dans un dossier à son nom. Jellyfin, en option, les lit sur ta télé.'],
    srt: ['SRT Merger', 'Les sous-titres', 'Il les trouve dans tes langues, les cale sur la voix et les ajoute au fichier.'],
    fin: ['C’est prêt.', 'L’affiche s’allume dans ta bibliothèque. Tu lances le film, ou tu le télécharges sur l’appareil que tu as en main.'],
    affiche: 'Affiche de Charade',
    films: 'Films',
    series: 'Séries',
    versions: [['Bluray-1080p', 'Retenue'], ['WEBDL-1080p', '4,1 Go'], ['WEBDL-720p', '1,6 Go']],
    avancee: ['66 %', '7 min restantes'],
    etatsVpn: [['Sans VPN', 'Connexion normale'], ['Avec Proton', 'Adresse cachée'], ['Proton coupé', 'À l’arrêt']]
  },
  questions: {
    titre: 'Questions',
    liste: [
      ['Est-ce sûr ?', 'Tant que tu ne l’ouvres pas, Séance n’écoute que sur ta machine. Il faut se connecter partout, même chez toi, par mot de passe ou clé d’accès. Ouverte à Internet, elle passe en HTTPS et seule sa page de connexion est joignable.'],
      ['Est-ce compliqué ?', 'Le script affiche un lien et tu règles tout dans le navigateur : dossier des médias, Jellyfin, nom de domaine, VPN. Il écrit la configuration et démarre les conteneurs. Relance-le pour changer une réponse.'],
      ['Est-ce légal ?', 'Séance est un outil de gestion, qui télécharge par torrent avec qBittorrent. Tu choisis tes sources toi-même : n’ajoute que celles dont tu as le droit de télécharger le contenu.']
    ]
  },
  installer: {
    titre: 'Installer Séance',
    systeme: 'Système',
    linux: 'Docker 28 ou plus récent, processeur x86-64 ou ARM 64 bits.',
    windows: 'Windows 10 ou 11, 64 bits. La commande demande git. Autorisation demandée pour qBittorrent.'
  },
  docs: { titre: 'Documentation', page: 'Documentation de Séance', intro: 'Installer Séance, s’en servir, et l’ouvrir à d’autres appareils.', sommaire: 'Sommaire', arrivee: ['Recherche', 'Téléchargement', 'Rangement', 'Sous-titres'], disque: 'Ton disque' },
  pied: ['Séance, logiciel libre sous licence GPL-3.0', 'Les logos appartiennent à leurs projets, sans lien officiel avec Séance.']
}
