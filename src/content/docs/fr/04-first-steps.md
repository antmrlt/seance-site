---
title: "Premiers pas"
group: "Commencer"
---

### 1. Crée ton compte

Ouvre `http://127.0.0.1:7900`, choisis un nom et un mot de passe. Ce premier compte est l'administrateur : il règle tout et ajoute les autres comptes.

Avec Docker, Séance demande aussi un code d'installation : le bouton « Ouvrir Séance » de l'assistant le remplit pour toi, et le script l'affiche. Pour le relire :

```sh
docker compose exec seance node serveur/compte/secours.js
```

### 2. Ajoute une source

Dans la page **Sources**, ajoute au moins une source dont tu as le droit de télécharger le contenu. Séance n'en fournit aucune. Le bouton de test du catalogue dit lesquelles répondent, pour les sources publiques. Les autres demandent un compte sur leur site.

### 3. Demande un film

Tape un titre dans la barre de recherche. Le bouton au bout de la barre passe des films aux séries. Règle la qualité et la langue juste en dessous, ouvre la fiche du titre, puis « Ajouter ». Son avancée s'affiche dans la page **Arrivées**.

### 4. Choisis tes sous-titres

Dans **Paramètres**, partie **Langues et sous-titres**, coche tes langues. Par défaut, Séance ajoute des sous-titres français.
