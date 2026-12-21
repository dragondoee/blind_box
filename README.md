# LOUMIE - Hirono & Dimoo

Un site web non commercial, consacré aux figurines « blind box » Hirono et Dimoo de la marque Pop Mart. Parcourez chaque collection, puis ouvrez une série dans une fenêtre modale pour en consulter la description et accéder à un lien vers la page du produit.

Aucune affiliation avec Pop Mart. Tous les personnages et images appartiennent à leurs propriétaires respectifs.

https://dragondoee.github.io/blind_box/

## Exécution en local

1. Clonez le dépôt.
2. Ouvrez `index.html` dans un navigateur ou utilisez l'extension « Live Server » de VS Code par exemple.

Une connexion Internet est requise pour l'API et Google Fonts.

## Choix de l'API

Nous avons choisi de faire notre propre API car aucune API en ligne n'existait et était gratuite pour notre sujet.

Fonctionnement de l'API :

| Requête | Utilisation |
|---|---|
| `GET /series?collection=<page>` | Liste des séries d'une collection, utilisée pour générer la grille |
| `GET /series/<id>` | Détails d'une série spécifique, utilisés pour remplir la fenêtre modale |

L'API fonctionne sur l'offre gratuite de Render : la première requête après une période d'inactivité peut prendre quelques secondes.

https://api-hirono-dimoo.onrender.com/api


## Choix techniques

### Conventions de nommage

Utilisation du camelCase en JS et minuscule spéparé par des traits d'union ("-") pour les classes HTML/CSS

Choix de l'anglais pour les noms de variables et de classes : cohérence et homogénéité du code, lisibilité.
  
Tout le site est également en anglais car la plupart des textes du site Popmart que nous avons réutilisé sont en anglais.

### Structure de fichiers

Fichiers HTML à la racine. Images, fiches de style et scripts regroupé dans leurs sous-dossiers respectif, dans un dossier commun : "assets".

Nous avons fait ce choix pour avoir des fichiers rangés et organisés.

La page d'accueil est index.html et sa fiche de style est home.css.
index.css est utilisé comme style commun à toutes les pages, c'est pourquoi la fiche de style d'index.html est nommé home.css.

Les pages dimmo et hirono ont un fichier script et fichier style commun, afin d'éviter des duplications de codes ainsi qu'avoir une cohérence visuelle.

## Accessiblité

- Structure sémantique : `header`, `nav`, `main`, `footer`, `dialog`
- Vérification du code HTML avec W3C
- Lien d'évitement (« skip link ») vers le contenu principal.
- Texte masqué visuellement (classe `.sr-only`) pour les informations uniquement visuelles, comme l'indication qu'un lien s'ouvre dans un nouvel onglet.
- Attribut `alt` explicite pour les images informatives ; attribut `alt` vide pour les images décoratives.
- Fenêtre modale associée à un libellé via `aria-labelledby`. 