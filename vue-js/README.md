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