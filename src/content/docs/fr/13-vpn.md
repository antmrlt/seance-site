---
title: "Proton VPN"
group: "Options"
---

Le VPN est facultatif : sans lui, qBittorrent utilise ta connexion normale. Avec lui, qBittorrent ne passe plus que par le VPN. S'il se coupe, le téléchargement s'arrête.

Il faut un abonnement Proton payant, car [l'offre gratuite bloque le torrent](https://protonvpn.com/support/p2p-vpn-redirection).

> La liaison a été testée avec un faux qBittorrent sous Windows et un serveur VPN injoignable sous Docker, pas encore avec un vrai compte Proton. Vérifie ton adresse de sortie avant de t'y fier.

### Sous Windows

1. Installe l'application Proton VPN et connecte-toi.
2. Dans Séance, ouvre **Paramètres**, partie **Réseau et appareils**, bloc **VPN**.
3. Choisis « Passer par Proton VPN ».

Séance ne voit jamais ton compte Proton. Le même bloc accepte la carte réseau d'un autre VPN. Seul qBittorrent est attaché au VPN : pour le reste du PC, c'est l'application Proton qui décide.

### Avec Docker

1. Sur [account.protonvpn.com](https://account.protonvpn.com), ouvre **Téléchargements**, puis **Configuration WireGuard**.
2. Crée une configuration et télécharge le fichier `.conf`.
3. Donne ce fichier au script :

```sh
bash installation/installer.sh --vpn-fichier proton.conf
```

Ou règle-le à la main dans `.env`, puis lance `docker compose up -d` :

```sh
COMPOSE_FILE=docker-compose.yml:docker-compose.vpn.yml
WIREGUARD_PRIVATE_KEY=...
SERVER_COUNTRIES=Netherlands
```

Vérifie la sortie. L'adresse affichée doit être différente de celle de ta box :

```sh
docker compose exec qbittorrent curl -s https://api.ipify.org
```

Si le VPN ne s'établit pas, qBittorrent ne démarre pas. Pour le retirer : `bash installation/installer.sh --sans-vpn`.

Séance ne règle pas la redirection de port de Proton. Les téléchargements marchent sans, mais moins de monde peut se connecter à toi.
