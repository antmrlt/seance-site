---
title: "Dépannage"
group: "Aide"
---

| Problème | Que faire |
|---|---|
| Le téléphone n'atteint pas Séance | Passe le réseau en « privé » dans Windows. Si seul `seance.local` échoue, utilise l'adresse en chiffres |
| « Accès refusé » avec Docker | `docker compose logs seance` donne l'adresse à ajouter dans `SEANCE_SOURCES` |
| « Accès refusé » derrière nginx | C'est normal en HTTP. Lance `certbot` pour passer en HTTPS |
| Pas de certificat HTTPS | Le nom doit pointer vers le serveur, ports 80 et 443 ouverts. `docker compose logs relais` dit ce qui bloque |
| « Trop d'essais » | Attends un quart d'heure, ou utilise une clé d'accès |
| Un film prêt ne s'enregistre pas tout seul | Garde un onglet Séance ouvert et autorise les téléchargements multiples. Sinon, « Télécharger ici » |
| Pas de sous-titres | Lis `C:\Media\outils\sous-titres.log` (Docker : `config/seance/outils/sous-titres.log`), puis utilise le bouton de la fiche |
| Un programme ne démarre pas | Ouvre la page [Services](#services), puis les journaux `seance.log` et `services.log` |
