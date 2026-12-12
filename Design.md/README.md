# La Team Comm

L'agence créative au service du sport. Création de contenu pour les clubs et les événements : vidéo, photo, réseaux.

Ce système est recréé à partir de la planche d'identité fournie par l'agence (groupe « References » dans les fichiers) et de deux fichiers du logo. Ce qui vient de la planche est repris tel quel. Ce qui n'y figure pas est signalé comme proposé.

## Fondamentaux de contenu

- **Signature.** « L'agence créative au service du sport », en capitales espacées (style `label`), précédée de deux slashes en dégradé.
- **Titres.** Courts, en capitales, dans la police de titre : « LE RÉSUMÉ DU MATCH », « RÉSULTAT 3 - 1 ». Un titre tient en deux lignes au plus.
- **Chiffres.** Scores, dates et prix se composent dans la police de titre, en grand, avec `bleu` ou `blanc` sur fond sombre.
- **Texte courant.** Phrases courtes et concrètes, en Inter. Les énumérations de métiers se séparent par un point médian : Vidéo • Photo • Réseaux • Clubs & Événements.
- **Vocabulaire.** Celui du terrain : rencontre, résultat, résumé, saison, club. Pas de jargon d'agence.

## Fondations visuelles

### Couleurs

| Jeton | Valeur | Rôle |
| --- | --- | --- |
| `violet` | #7B3CFF | Primaire. Départ du dégradé, aplats, accents |
| `bleu` | #00B3FF | Secondaire. Arrivée du dégradé, chiffres, accents |
| `noir` | #0A0A0A | Fond principal de la marque |
| `blanc` | #F5F5F5 | Logotype, titres et texte sur noir |
| `rec` | #F70504 | Point ● REC uniquement (relevé sur le logo) |

Le thème sombre est le thème de référence : la marque vit sur `noir`. Les jetons `ground`, `surface`, `ink`, `muted` et `line` servent à construire les supports dans les deux thèmes ; `surface`, `muted` et `line` sont proposés, la planche ne les définit pas.

Règles de contraste :

- `blanc` sur `noir` et `noir` sur `blanc` pour tout texte.
- `bleu` en texte sur fond sombre seulement. Jamais de texte en `bleu` sur fond clair.
- `violet` sur fond sombre : titres de 24 px et plus et éléments graphiques. En petit texte, utiliser `blanc` ou `bleu`.
- Texte posé sur un aplat `violet` : `blanc`. Sur un aplat `bleu` : `noir`.

### Dégradé identitaire

`degrade-identitaire` va de `violet` à `bleu`, de gauche à droite. Il porte les éléments d'accent : soulignement sous le logotype, slashes, parallélogramme. Il ne passe jamais derrière un paragraphe.

### Typographies

- **Bebas Neue** (`display`) : titres, impact, chiffres. Toujours en capitales, la police n'a pas de minuscules.
- **Inter** (`sans`) : textes, informations, interfaces.

Les deux polices sont servies par Google Fonts. Les tailles de l'échelle (`display-xl` à `caption`) sont proposées : la planche nomme les polices et leurs rôles, pas les corps.

Le lettrage du logo (italique gras incliné) est un dessin propre au logo. Il ne se recompose pas avec Bebas Neue.

### Éléments graphiques

| Élément | Usage |
| --- | --- |
| Slashes `///` en dégradé | Puce d'ouverture devant une signature ou un intitulé |
| Cadre viseur `[ ]` à angles arrondis | Encadre un sujet, comme le viseur d'une caméra : un score, une photo, le logotype |
| Marqueur ● REC | Point `rec` suivi de « REC » en italique gras. Signale le direct, la captation |
| Parallélogramme en dégradé | Forme d'accent, reprend le triangle de lecture du logo |

### Règles d'utilisation (planche)

1. Utiliser le dégradé violet vers bleu pour les éléments d'accent.
2. Conserver un bon contraste et une forte lisibilité.
3. Privilégier des compositions dynamiques et épurées.
4. Respecter une zone de protection autour du logo : au moins `space-64` sur un support d'écran.

### Espacements et rayons

`space-4` à `space-64` et `radius-sm` à `radius-lg` sont proposés pour construire cartes et grilles. Les cartes de la planche ont des angles arrondis de l'ordre de `radius-md`.

## Logo

La planche prévoit six formes : version principale sur fond clair, version monochrome blanche, symbole seul (ballon), monogramme « TC », version typographique, et la version complète sur fond sombre.

Seule la version complète sur fond sombre existe en fichier, en deux cadrages (groupe « Logos »). Ce sont des images avec leur fond et leurs halos : elles se posent en pleine largeur ou dans un bloc à bords nets, jamais détourées sur une autre couleur. Les autres variantes sont à fournir en fichiers vectoriels ; ne pas les redessiner.

## Iconographie

La planche montre quatre pictogrammes d'univers au trait blanc dans un carré noir arrondi : Vidéo, Photo, Création, Sport / Énergie. Aucun fichier d'icône n'a été fourni. En attendant, utiliser un jeu d'icônes au trait régulier, épaisseur constante, dans un carré `noir` à `radius-md`.

## Ce qui manque

- Fichiers vectoriels du logo et de ses cinq autres variantes.
- Fichiers des quatre pictogrammes.
- Validation par l'agence des valeurs proposées : `surface`, `muted`, `line`, échelle de tailles, espacements, rayons.
