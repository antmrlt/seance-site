---
title: "Développer"
group: "Aide"
---

Il te faut Node 22 ou plus. Le serveur n'a aucune dépendance, et l'interface est en React.

```sh
npm install
npm run demo
```

La démo tourne sur `http://127.0.0.1:7901`, avec de fausses données.

| Commande | Effet |
|---|---|
| `npm test` | Lance les tests, avec de faux services |
| `npm run dev` | Recharge l'interface à chaque changement, en plus de la démo |
| `npm run build` | Compile `app/` vers `interface/` |
| `npm run paquet` | Fabrique le `.exe` et le `.zip` pour Windows |

| Dossier | Contenu |
|---|---|
| `app/` | L'interface |
| `serveur/` | Le serveur local |
| `installation/` | Les installeurs Windows et Linux |
| `docker/` | L'image Docker, Caddy et nginx |
| `outils/` | Les sous-titres, avec SRT Merger |
| `test/` | Les tests et les faux services |
