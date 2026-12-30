---
title: "First steps"
group: "Get started"
---

### 1. Create your account

Open `http://127.0.0.1:7900`, choose a name and a password. This first account is the administrator: it sets everything and adds the other accounts.

To use the app in English, go to **Paramètres**, then **Affichage**, and pick your language. It is set per device.

With Docker, Séance also asks for a setup code. The setup page's “Ouvrir Séance” button fills it in for you, and the script prints it. To read it again:

```sh
docker compose exec seance node serveur/compte/secours.js
```

### 2. Add a source

On the **Sources** page, add at least one source whose content you have the right to download. Séance doesn't provide any. The catalogue's test button tells you which public sources respond. The others need an account on their site.

### 3. Ask for a film

Type a title in the search bar. The button at the end of the bar switches between films and series. Set the quality and language just below, open the title's page, then click “Add”. Its progress shows on the **Arrivals** page.

### 4. Choose your subtitles

In **Settings**, under **Languages and subtitles**, pick your languages. By default, Séance adds French subtitles.
