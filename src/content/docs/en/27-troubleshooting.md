---
title: "Troubleshooting"
group: "Help"
---

| Problem | What to do |
|---|---|
| The phone can't reach Séance | Set the network to “private” in Windows. If only `seance.local` fails, use the numeric address |
| “Access denied” with Docker | `docker compose logs seance` gives the address to add to `SEANCE_SOURCES` |
| “Access denied” behind nginx | This is normal over HTTP. Run `certbot` to switch to HTTPS |
| No HTTPS certificate | The name must point to the server, with ports 80 and 443 open. `docker compose logs relais` says what's blocking |
| “Too many attempts” | Wait fifteen minutes, or use a passkey |
| A finished film doesn't save itself | Keep a Séance tab open and allow multiple downloads. Otherwise, “Download here” |
| No subtitles | Read `C:\Media\outils\sous-titres.log` (Docker: `config/seance/outils/sous-titres.log`), then use the button on the film's page |
| A program doesn't start | Open the [Services](#services) page, then the `seance.log` and `services.log` logs |
