import type { Textes } from '.'

export default {
  titre: 'Séance: films and series from a single window',
  description: 'Séance installs qBittorrent, Prowlarr, Radarr and Sonarr, connects them, and runs them all from a single window.',
  menu: { aria: 'Main', accueil: 'Séance, home', docs: 'Documentation', contribuer: 'Contribute', autre: 'Français', contenu: 'Skip to content', pied: 'Footer' },
  copier: 'Copy',
  copie: 'Copied',
  echec: 'Failed',
  haut: {
    titre: ['One command,', 'and it’s all installed.'],
    avec: 'Linux with Docker.',
    windows: 'Install on Windows'
  },
  demo: {
    aria: 'Demo of Séance',
    pause: 'Pause',
    lecture: 'Play',
    chapitres: [
      ['Search', 'Type a title. Results appear as you go.'],
      ['Pick a version', 'Compare what your sources offer, then add the one you want.'],
      ['Arrival', 'Follow it live: download, filing, subtitles. Sped up here.'],
      ['Ready', 'The film is in your library, subtitles included.'],
      ['Discover', 'Browse the titles people are talking about.'],
      ['Subtitles', 'Set your languages once, for every film that comes next.'],
      ['How it works', 'See which program does what, and how they connect.']
    ]
  },
  programmes: { installes: 'Installed and connected by Séance', option: 'Optional' },
  trajet: {
    titre: 'From title to finished film',
    intro: 'Each program has one job. Séance installs them and gets them working together.',
    seance: ['Séance', 'The only screen, port 7900', 'You type a title, on your PC or your phone. Séance hands the request to the right program.'],
    arr: ['Radarr and Sonarr', 'Films, port 7878. Series, port 8989', 'Radarr handles films, Sonarr handles series and their new episodes. They look for a version that fits your settings.'],
    prowlarr: ['Prowlarr', 'Search, port 9696', 'It queries every source you’ve added, and only those.'],
    qbittorrent: ['qBittorrent', 'Download, port 8090', 'It downloads the version picked. You follow along in Séance, and can pause or cancel.'],
    vpn: ['Proton VPN', 'Optional, with a paid plan', 'You can download without a VPN. If you turn Proton on, qBittorrent only goes through it: if it drops, the download stops instead of falling back to your normal connection.'],
    disque: ['Your disk', 'Films and series', 'Each film is filed in a folder of its own. Jellyfin, if you add it, plays them on your TV.'],
    srt: ['SRT Merger', 'Subtitles', 'It finds them in your languages, syncs them to the voices and adds them to the file.'],
    fin: ['It’s ready.', 'The poster lights up in your library. Play the film, or download it to the device in your hand.'],
    affiche: 'Charade poster',
    films: 'Films',
    series: 'Series',
    versions: [['Bluray-1080p', 'Picked'], ['WEBDL-1080p', '4.1 GB'], ['WEBDL-720p', '1.6 GB']],
    avancee: ['66%', '7 min left'],
    etatsVpn: [['Without a VPN', 'Normal connection'], ['With Proton', 'Address hidden'], ['Proton drops', 'Stopped']]
  },
  questions: {
    titre: 'Questions',
    liste: [
      ['Is it safe?', 'Until you open it up, Séance only listens on your own machine. You sign in everywhere, even at home, with a password or a passkey. Opened to the internet, it uses HTTPS and only its sign-in page can be reached.'],
      ['Is it complicated?', 'The script prints a link and you set everything up in your browser: media folder, Jellyfin, domain name, VPN. It writes the configuration and starts the containers. Run it again to change an answer.'],
      ['Is it legal?', 'Séance is a management tool that downloads torrents with qBittorrent. You choose the sources yourself: only add those whose content you have the right to download.']
    ]
  },
  installer: {
    titre: 'Install Séance',
    systeme: 'System',
    linux: 'Docker 28 or later, x86-64 or 64-bit ARM processor.',
    windows: 'Windows 10 or 11, 64-bit. The command needs git. Asks for permission for qBittorrent.'
  },
  docs: { titre: 'Documentation', page: 'Séance documentation', intro: 'Install Séance, use it, and open it to your other devices.', sommaire: 'Contents', arrivee: ['Search', 'Download', 'Filing', 'Subtitles'], disque: 'Your disk' },
  pied: ['Séance, free software under the GPL-3.0 licence', 'Logos belong to their projects, which have no official link to Séance.']
} satisfies Textes
