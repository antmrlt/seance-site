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
  trajet: {
    titre: 'Du titre au film prêt',
    intro: 'Chaque programme a un seul rôle. Séance les installe et les fait travailler ensemble.',
    seance: ['Séance', 'Tu tapes un titre, sur ton PC ou ton téléphone.'],
    arr: ['Radarr et Sonarr', 'L’un s’occupe des films, l’autre des séries. Ils cherchent une version selon tes réglages.'],
    prowlarr: ['Prowlarr', 'Il interroge les sources que tu as ajoutées, et seulement celles-là.'],
    qbittorrent: ['qBittorrent', 'Il télécharge la version retenue. Tu suis l’avancée dans Séance.', 'En option, par Proton VPN (payant).'],
    disque: ['Ton disque', 'Chaque film est rangé dans un dossier à son nom.', 'En option, Jellyfin les lit sur ta télé.'],
    srt: ['SRT Merger', 'Il trouve les sous-titres dans tes langues, les cale sur la voix et les ajoute au fichier.'],
    fin: ['C’est prêt.', 'Tu lances le film, ou tu le télécharges sur l’appareil que tu as en main.'],
    image: 'Image du film Clayface',
    films: 'Films',
    series: 'Séries',
    versions: [['Bluray-1080p', 'Retenue'], ['WEBDL-1080p', '4,1 Go'], ['WEBDL-720p', '1,6 Go']],
    avancee: ['66 %', '7 min restantes']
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
