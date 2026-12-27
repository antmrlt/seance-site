---
title: "Sécurité"
group: "Aide"
---

- **Fermée au départ.** Séance n'écoute que sur `127.0.0.1`, demande de se connecter et refuse les demandes venant d'autres sites.
- **Mot de passe.** Il est haché avec scrypt. Pour les sessions et les codes de secours, seule une empreinte est gardée.
- **Essais limités.** Cinq essais ratés par adresse et cinquante en tout, par quart d'heure. Un appareil déjà connu a sa propre limite : une attaque ne peut pas t'enfermer dehors.
- **Sessions.** Elles durent 12 heures, ou 30 jours avec « Rester connecté ». Sans activité, elles s'arrêtent après 2 heures, ou 7 jours. Les réglages sensibles redemandent une vérification après dix minutes.
- **Identifiants des programmes.** Sous Windows, ils sont chiffrés pour ton compte. Avec Docker, ils sont dans un fichier non chiffré, que seul l'utilisateur de Séance peut lire.
- **Autres appareils.** L'accès réseau est coupé au départ. Il n'est pas chiffré, et son code remplace le compte. Il n'existe pas quand Séance est ouverte à Internet.

Quelqu'un qui a la main sur la machine ou sur ta session peut lire les données de Séance et effacer le compte. Le code de connexion n'a pas été audité par quelqu'un d'extérieur.
