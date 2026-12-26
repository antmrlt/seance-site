---
title: "With BunkerWeb"
group: "On a server"
---

If [BunkerWeb](https://www.bunkerweb.io) already serves another application, Séance goes through it, under its own name. A subdomain with an A record is enough.

The script detects it and prepares a `docker-compose.override.yml`. If you agree, it places the file next to BunkerWeb's compose file and recreates its containers: the other site goes down for a moment. To undo this, delete the file and run `docker compose up -d` again in that folder.

> Don't add an AAAA record if BunkerWeb's Docker network has no IPv6. All IPv6 visitors would share one address, and one person's failed attempts would block the others.
