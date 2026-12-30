---
title: "Troubleshooting"
group: "Help"
---

| Problem | What to do |
|---|---|
| The phone can't reach Séance | Set the network to “private” in Windows. If only `seance.local` fails, use the numeric address. With Docker, check `SEANCE_ECOUTE_RESEAU=0.0.0.0` |
| “Access denied” with Docker | `docker compose logs seance` gives the address to add to `SEANCE_SOURCES` |
| No HTTPS certificate | The name must point to the server, with ports 80 and 443 open. `docker compose logs relais` says what's blocking |
| “Too many attempts” | Wait fifteen minutes, or use a passkey |
| “Administrator only.” | This account can't change that setting, or someone else asked for this title. Ask the administrator |
| A finished film doesn't save itself | Keep a Séance tab open and allow multiple downloads. Otherwise, “Download here” |
| No subtitles | Read `C:\Media\outils\sous-titres.log` (Docker: `config/seance/outils/sous-titres.log`), then use “Audio and subtitles” on the film's page |
| qBittorrent stays at 0% with the VPN | `docker compose logs qbittorrent` must say “VPN prêt”. If not, `docker compose logs gluetun` says what's blocking |
| A program doesn't start | Open the [Services](#services) page, then the `seance.log` and `services.log` logs |
