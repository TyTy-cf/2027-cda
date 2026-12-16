# TP : Pokédex

L'application à réaliser affiche les Pokémon à partir de la PokéAPI : https://pokeapi.co/

Documentation de l'API : https://pokeapi.co/docs/v2

---

# 1. Préparer le projet

## Objectif

Disposer d'un projet Vue + TypeScript fonctionnel, prêt à accueillir l'application.

### Créer le projet

- Créer un projet nommé `pokedex` avec `create-vue`, en TypeScript, avec ESLint et Prettier, sans les composants d'exemple
- Installer les dépendances et lancer le serveur de développement
- Vérifier que la page s'affiche dans le navigateur et que les Vue DevTools détectent l'application

### Personnaliser `index.html`

- Déclarer la langue de la page en français
- Donner un titre explicite à l'onglet
- Ajouter une meta description
- Remplacer le favicon par une icône de votre choix, placée dans `public/`

### Nettoyer `App.vue`

- Supprimer tout le contenu par défaut
- Afficher un titre principal « Pokédex »
- Ajouter un style propre au composant pour ce titre

---

# 2. Décrire les entités

## Objectif

Modéliser en TypeScript les données renvoyées par l'API, avant d'écrire la moindre requête.

### Explorer l'API

- Ouvrir dans le navigateur la liste des Pokémon : `https://pokeapi.co/api/v2/pokemon?limit=151`
- Ouvrir le détail d'un Pokémon : `https://pokeapi.co/api/v2/pokemon/25`
- Ouvrir la liste des Pokédex : `https://pokeapi.co/api/v2/pokedex`, puis le détail de l'un d'entre eux
- Repérer dans chaque réponse les informations utiles à l'application

### Écrire les interfaces

- Créer un fichier dédié aux types dans `src/`
- Écrire une interface pour une ressource nommée (nom + URL), utilisée partout dans l'API
- Écrire une interface pour la réponse de la liste des Pokémon
- Écrire une interface pour un Pokémon détaillé, limitée à ce que l'application affichera : identifiant, nom, taille, poids, image, types, statistiques
- Écrire une interface pour un Pokédex et pour une entrée de Pokédex
- Aucune propriété ne doit être typée `any`

---

# 3. Une première liste en dur

## Objectif

Afficher une liste de Pokémon sans appel à l'API, en utilisant les directives du template.

### Afficher des données en dur

- Déclarer dans `App.vue` un tableau d'au moins six Pokémon écrits à la main, typé avec vos interfaces
- Afficher pour chacun son numéro, son nom et son image
- Afficher la liste avec `v-for` et une clé adaptée
- Afficher un message si la liste est vide

### Ajouter de l'interaction

- Ajouter un champ de recherche relié à une donnée, et afficher sous le champ le texte saisi
- Permettre de marquer un Pokémon comme « capturé » au clic
- Appliquer un style différent aux Pokémon capturés
- Afficher le nombre total de Pokémon de la liste
- Désactiver un bouton « Tout relâcher » tant qu'aucun Pokémon n'est capturé

---

# 4. La page d'accueil : la première génération

## Objectif

Afficher les 151 Pokémon de la première génération depuis l'API, avec des composants écrits en **Options API**.

### Charger les données

- Au démarrage du composant, récupérer les 151 premiers Pokémon depuis l'API
- La page d'accueil ne doit effectuer **qu'une seule requête**
- Gérer les trois états : chargement, erreur, données reçues
- Typer la réponse avec vos interfaces

### Découper en composants

- Créer un composant `HomeView` qui contient toute la page d'accueil ; `App.vue` ne fait plus que l'afficher
- Créer un composant `PokemonCard` qui affiche un seul Pokémon : numéro, nom et image
- `PokemonCard` reçoit le Pokémon à afficher par une prop typée et obligatoire
- `HomeView` affiche une `PokemonCard` par Pokémon

### Choix du Pokédex

- Créer `HomeView`, elle sera enfant de `App.vue`
- Dans ce composant, récupérer les différents Pokédex existants via l'URL : `https://pokeapi.co/api/v2/pokedex?limit=35`
- Identifier de quel type sera le JSON récupéré par cette URL, et le déclarer dans le `data`, la logique sera la même que pour `Pokedex.vue`
- Le composant doit afficher une liste de bouton contenant les noms des pokédex, et au click sur l'un d'entre eux, affichera le pokédex en question
  (PS : il faudra trèèèèèès probablement réutiliser le `Pokedex.vue` et lui donner l'information du Pokédex à afficher, PEUT-ÊTRE que le composant `Pokedex.vue` va devoir légèrement CHANGER !)

---

# 5. Pour aller plus loin : les Pokédex

## Objectif

Mettre en place une relation parent-enfant : un composant parent affiche des boutons, et chaque bouton affiche le Pokédex correspondant. Tout est écrit en **Options API**.

### Le composant enfant

- Créer un composant `PokedexList` qui reçoit en prop le nom d'un Pokédex
- Il charge les entrées de ce Pokédex depuis l'API et les affiche : numéro dans le Pokédex et nom du Pokémon
- Il gère les états de chargement et d'erreur
- Quand la prop change, il recharge les données du nouveau Pokédex

### Le composant parent

- Créer un composant `PokedexSelector` qui affiche un bouton par Pokédex, pour au moins trois Pokédex régionaux de votre choix
- Au clic sur un bouton, le parent affiche `PokedexList` avec le bon Pokédex
- Le bouton du Pokédex affiché est mis en évidence
- Aucun Pokédex n'est affiché tant qu'aucun bouton n'a été cliqué : afficher un message à la place

### Compléter

- `PokedexList` prévient son parent du nombre d'entrées chargées ; le parent affiche ce nombre à côté du titre du Pokédex
- Afficher `PokedexSelector` sous la liste de la page d'accueil

---