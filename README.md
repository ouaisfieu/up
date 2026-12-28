# Soulèvements

Site statique en français sur les soulèvements populaires : pourquoi ils éclatent, comment ils gagnent ou perdent, et ce qu'il en reste.

Adresse prévue : <https://ouaisfieu.github.io/up/>

## Mettre le site en ligne

Dans **Settings → Pages**, choisir **Deploy from a branch**, puis la branche `main` et le dossier `/docs`. Le site est publié en une minute environ, et à chaque modification de `docs/` sur `main`.

## Modifier le site

Tout le contenu est dans `contenu/`. Le dossier `docs/` est généré : ne pas le modifier à la main.

```sh
node outils/build.mjs
```

Il faut Node 20 ou plus récent, et rien d'autre à installer. La commande s'arrête si une fiche est incomplète ou si un lien interne est cassé. Pour voir le résultat : `python3 -m http.server -d docs`, puis <http://localhost:8000>. Il faut ensuite envoyer `contenu/` et `docs/` ensemble.

| Fichier | Contenu |
|---|---|
| `contenu/cas-1.mjs`, `contenu/cas-2.mjs` | Les fiches des soulèvements |
| `contenu/pages/*.md` | Les chapitres et les pages longues |
| `contenu/idees-recues.mjs` | Les idées reçues et leur verdict |
| `contenu/glossaire.mjs` | Le glossaire |
| `contenu/corrections.mjs` | Le journal des corrections |
| `contenu/bibliotheque.json` | Les références des six synthèses |
| `statique/` | Style, script, polices, icônes |
| `outils/build.mjs` | La construction du site, les graphiques et la carte |

La date de vérification affichée en bas de page se change en haut de `outils/build.mjs` (`MAJ` et `MAJ_ISO`).

## Modifier ou ajouter un cas

Copier une fiche existante dans `contenu/cas-2.mjs` et changer les champs.

| Champ | Sens |
|---|---|
| `id` | Identifiant unique, repris dans l'adresse : `kenya-2024` |
| `nom`, `court`, `pays` | Titre de la fiche, texte de la pancarte, pays |
| `debut`, `fin` | Années. `fin: null` si le mouvement est encore actif |
| `lat`, `lon`, `region` | Position sur la carte et région |
| `issue` | `tombe`, `cede` ou `tenu` : ce qu'a fait le pouvoir |
| `apres` | `nouveau` (une relève élue a gouverné), `repris` (d'autres ont pris la place), `guerre`, `acquis` (des gains ont duré), `inchange`, `encours` |
| `fiab` | `solide` : source institutionnelle ou universitaire, ou deux sources indépendantes. `correct` : une seule source ouverte |
| `dispute` | `true` si les bilans sérieux ne s'accordent pas |
| `ajout` | `true` si le cas ne vient pas des six synthèses |
| `declencheur`, `forme`, `bilan` | Phrases courtes de la colonne de faits |
| `min`, `max` | Nombre de morts, le plus bas et le plus haut. À omettre si inconnu |
| `recit`, `lecon`, `doute` | Textes de la fiche. Une ligne vide sépare deux paragraphes |
| `src` | Liste de `['titre', 'adresse']`, au moins une |
| `synth` | Synthèses qui traitent le cas |

Quand un chiffre publié change, ajouter une ligne dans `contenu/corrections.mjs`.

## Crédits

Polices Archivo et Literata, sous licence SIL Open Font License (textes dans `statique/polices/`). Fond de carte Natural Earth, domaine public.

`google904c7912b51bcbda.html` sert à la vérification Google Search Console. La copie de `statique/` est celle qui est publiée avec le site.
