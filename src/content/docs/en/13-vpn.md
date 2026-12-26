---
title: "Proton VPN"
group: "Options"
---

The VPN is optional: without it, qBittorrent uses your normal connection. With it, qBittorrent only goes through the VPN. If the VPN drops, downloads stop.

You need a paid Proton plan, because [the free plan blocks torrents](https://protonvpn.com/support/p2p-vpn-redirection).

> This was tested with a stand-in for qBittorrent on Windows and an unreachable VPN server on Docker, not yet with a real Proton account. Check your exit address before you rely on it.

### On Windows

1. Install the Proton VPN app and sign in.
2. In Séance, open **Settings**, then **Network and devices**, then the **VPN** block.
3. Choose “Use Proton VPN”.

Séance never sees your Proton account. The same block accepts another VPN's network adapter. Only qBittorrent is tied to the VPN: for the rest of the PC, the Proton app decides.

### With Docker

1. On [account.protonvpn.com](https://account.protonvpn.com), open **Downloads**, then **WireGuard configuration**.
2. Create a configuration and download the `.conf` file.
3. Give that file to the script:

```sh
bash installation/installer.sh --vpn-fichier proton.conf
```

Or set it by hand in `.env`, then run `docker compose up -d`:

```sh
COMPOSE_FILE=docker-compose.yml:docker-compose.vpn.yml
WIREGUARD_PRIVATE_KEY=...
SERVER_COUNTRIES=Netherlands
```

Check the exit. The address printed must differ from your home one:

```sh
docker compose exec qbittorrent curl -s https://api.ipify.org
```

If the VPN can't connect, qBittorrent doesn't start. To remove it: `bash installation/installer.sh --sans-vpn`.

Séance doesn't set up Proton's port forwarding. Downloads work without it, but fewer people can connect to you.
