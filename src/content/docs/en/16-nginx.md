---
title: "With nginx"
group: "On a server"
---

If nginx is already there, or ports 80 and 443 are taken, the script doesn't install Caddy. It writes a configuration to `config/nginx/seance.conf` and prints the commands to run: the copy, the check, then `certbot` for the certificate. It doesn't change your nginx itself.

By hand, the steps are at the top of `docker/nginx.conf`, with `docker-compose.nginx.yml` in place of `docker-compose.internet.yml`.
