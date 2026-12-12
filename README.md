# Rebake — La Recette du Jour & son Livre de pâtisseries

Une recette de plat équilibré (cuisson ≤ 30 min) par jour, avec la liste de courses cochable pour le lendemain, des favoris, un catalogue filtrable (origine, thème), une recherche par ingrédients disponibles — et un **livre de pâtisseries** : catalogue de pâtisseries à cocher « faite », photo de ton résultat pour chaque recette, recherche de pâtisserie par ingrédients, et les **jours de fêtes** signalés dans le calendrier avec les pâtisseries traditionnelles à essayer (galette des rois à l'Épiphanie, crêpes à la Chandeleur, beignets le Mardi gras, bûche de Noël…).

## Utiliser l'application en ligne

👉 https://apervag.github.io/Rebake/

Sur téléphone (Android / iPhone) : ouvrir ce lien, puis « Ajouter à l'écran d'accueil ».

## Télécharger l'application (fichier unique, fonctionne hors ligne)

- Fichier unique : [app-standalone.html](https://github.com/APERVAG/Rebake/blob/main/app-standalone.html) → bouton « Download » (ou clic droit → « Enregistrer sous » sur le lien raw : https://raw.githubusercontent.com/APERVAG/Rebake/main/app-standalone.html)
- Tout le dépôt en ZIP : bouton « Code » → « Download ZIP » sur la page du dépôt.

Le fichier `app-standalone.html` s'ouvre directement dans n'importe quel navigateur (double-clic), sans connexion Internet. Les fichiers `index.html` + `data-1.js` + `data-2.js` + `data-3.js` + `app.js` servent la version en ligne (GitHub Pages).

## Contenu

- 326 recettes de plats (françaises, méditerranéennes, asiatiques, indiennes, créoles, maghrébines, mexicaines et d'Europe de l'est), cuisson ≤ 30 minutes.
- 27 recettes de pâtisserie dans le livre (data-3.js).

## Données locales

Favoris, recettes « faites », photos de tes résultats, courses cochées et ingrédients cochés sont stockés localement dans le navigateur (localStorage) et exportables/importables en JSON depuis l'onglet Favoris.
