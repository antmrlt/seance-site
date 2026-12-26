# Site de Séance

Le site vitrine et la documentation de [Séance](https://github.com/antmrlt/seance), en anglais et en français.

```sh
npm install
npm run dev
```

Le site s'ouvre sur <http://localhost:4321>. Il faut Node 22.22 ou plus récent.

| Commande | Effet |
|---|---|
| `npm run dev` | Le site en local, rechargé à chaque modification |
| `npm run build` | Construit le site dans `dist/` : des fichiers statiques, à poser sur n'importe quel hébergeur |
| `npm run preview` | Sert `dist/` en local |
| `npm test` | Construit, puis vérifie les liens, les ancres et que les deux langues ont les mêmes sections |

## Mettre en ligne

Le site est prévu pour GitHub Pages. Dans les réglages du dépôt, **Pages**, choisis la source **GitHub Actions**, puis lance le workflow « Pages » une première fois. Ensuite, chaque envoi sur `main` met le site à jour. Tant que Pages n'est pas activé, le workflow ne fait rien.

Ailleurs : `SITE=https://adresse.du.site/ npm run build`, puis copie `dist/`. L'adresse sert aux liens entre langues et à l'image de partage.

## Modifier

| Quoi | Où |
|---|---|
| Les textes de l'accueil | `src/textes/en.ts` et `src/textes/fr.ts` |
| La documentation | `src/content/docs/<langue>/`, un fichier par section |
| Les couleurs et les polices | `src/styles/base.css` |

Le nom d'un fichier de documentation donne son ordre et son adresse : `13-vpn.md` devient `/docs/#vpn`. Une section existe toujours dans les deux langues, sous le même nom.

Le site fait foi pour la documentation : le README de Séance se met en accord avec lui.

## Refilmer la démo

La vidéo de l'accueil est une prise continue de la vraie application, avec des données de démonstration. Il faut Chrome, ffmpeg et le dépôt de Séance à côté de celui-ci, dans `../Seance` (sinon, `SEANCE=chemin`).

```sh
node outils/film/filmer.mjs
node outils/film/filmer.mjs tel
node outils/film/monter.mjs
```

Compte deux à trois minutes par prise.

## Avant la mise en ligne

- Rendre public le dépôt de Séance : la commande d'installation échoue tant qu'il est privé.
- Vérifier les droits des affiches et des images de films pour la France (`outils/film/images`, `src/assets/charade.jpg`). Celles de Charade viennent de Wikimedia Commons, classées dans le domaine public aux États-Unis.
- Ajouter le fichier de licence GPL-3.0 au dépôt de Séance : le site l'annonce.
- Traduire le script d'installation et l'installeur Windows, en français seulement aujourd'hui.
