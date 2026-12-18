# Sujet A : Todo liste

## Objectif

Réaliser une todo liste simple, sans API, en manipulant les directives du template, les props, les événements et les données calculées.

### A.1 Préparer le projet

- Créer un projet nommé `todo` avec `create-vue`
- Personnaliser `index.html` (langue, titre, meta description, favicon)
- Nettoyer `App.vue` et afficher un titre principal « Mes tâches »

### A.2 Décrire l'entité

- Créer un fichier dédié aux types dans `src/`
- Écrire une interface `ITodo` : identifiant, libellé, état (faite ou non), priorité, date de création
- La priorité est toujours `Faible`, `Normale`, `Forte`, `Urgente`

### A.3 Afficher et ajouter des tâches

- Créer un composant `TodoList`, enfant de `App.vue`, qui contient la liste des tâches
- Afficher les tâches avec `v-for` et une clé adaptée
- Afficher un message si la liste est vide
- Ajouter un champ texte et un bouton « Ajouter » : la tâche est ajoutée à la validation du formulaire (bouton **ou** touche Entrée)
- Le champ est vidé après l'ajout, et le bouton est désactivé tant que le champ est vide (espaces compris)

### A.4 Découper en composants

- Créer un composant `TodoItem` qui affiche une seule tâche, reçue par une prop typée et obligatoire
- Une case à cocher permet de marquer la tâche comme faite ; une tâche faite a un style différent (texte barré, par exemple)
- Un bouton permet de supprimer la tâche
- `TodoItem` **ne modifie jamais sa prop** : il émet des événements (`toggle`, `remove`) que `TodoList` traite

### A.5 Filtrer et compter

- Afficher le nombre de tâches restantes (« 3 tâches restantes », attention au singulier/pluriel)
- Ajouter trois boutons de filtre : « Toutes », « À faire », « Faites » ; le filtre actif est mis en évidence
- Ajouter un bouton « Supprimer les tâches faites », désactivé s'il n'y en a aucune
- Les valeurs dérivées (tâches filtrées, compteur…) doivent être des données calculées, pas des données stockées

### A.6 Pour aller plus loin

- Sauvegarder les tâches dans le `localStorage` et les recharger au démarrage
- Permettre de modifier le libellé d'une tâche par un double-clic

---

# Sujet B : RPG Battle Royale

## Objectif

Simuler un battle royale entre 20 personnages : chacun se bat jusqu'à ce qu'il n'en reste qu'un. Les personnages sont modélisés avec des **classes TypeScript et de l'héritage**, et gagnent des niveaux en éliminant leurs adversaires.

### Les statistiques

Chaque personnage possède uniquement les statistiques suivantes :

| Statistique             | Rôle                                                                        |
| ----------------------- | --------------------------------------------------------------------------- |
| `lifePoint`             | Points de vie maximum                                                       |
| `attackMin`             | Dégâts minimum d'une attaque                                                |
| `attackMax`             | Dégâts maximum d'une attaque                                                |
| `defense`               | Dégâts retirés à chaque coup reçu                                           |
| `criticalStrikeChance`  | Chance de coup critique, en pourcentage (0 à 100)                           |
| `criticalStrikePercent` | Multiplicateur d'un coup critique, en pourcentage (150 par défaut, soit ×1,5) |

Calcul des dégâts d'une attaque :

1. Tirer un nombre entier au hasard entre `attackMin` et `attackMax` (inclus)
2. Tirer un nombre entre 0 et 100 : s'il est inférieur à `criticalStrikeChance`, le coup est critique et les dégâts sont multipliés par `criticalStrikePercent / 100`
3. Retirer la `defense` de la cible
4. Arrondir à l'entier, avec un minimum de 1 dégât

### Les statistiques de départ (niveau 1)

| Classe    | `lifePoint` | `attackMin` | `attackMax` | `defense` | `criticalStrikeChance` | `criticalStrikePercent` |
| --------- | ----------- | ----------- | ----------- | --------- | ---------------------- | ----------------------- |
| `Warrior` | 130         | 12          | 18          | 7         | 6                     | 150                     |
| `Mage`    | 80          | 24          | 32          | 2         | 10                     | 150                     |
| `Rogue`   | 90          | 14          | 20          | 4         | 20                     | 200                     |
| `Paladin` | 115         | 11          | 17          | 6         | 6                     | 150                     |

- **Warrior** : beaucoup de points de vie et la meilleure défense
- **Mage** : les plus gros dégâts, mais peu de points de vie et presque pas de défense
- **Rogue** : peu de points de vie, une défense un peu meilleure que le mage, des dégâts moyens ; sa force, ce sont les critiques (fréquents et à ×2)
- **Paladin** : un mixte avec le guerrier, un peu moins solide et moins fort, compensé par son bouclier et ses soins (voir B.3)

Ces valeurs sont un point de départ équilibré : libre à vous de les ajuster après quelques parties.

### Règle de montée de niveau

Pas d'expérience : on compte uniquement les **kills**. Un personnage commence au niveau 1. Pour passer au niveau suivant, il lui faut autant de kills que son niveau actuel, comptés depuis son dernier passage de niveau :

| Passage            | Kills nécessaires depuis le niveau précédent | Kills au total  |
| ------------------ | -------------------------------------------- | --------------- |
| Niveau 1 → 2       | 1                                            | 1               |
| Niveau 2 → 3       | 2                                            | 3               |
| Niveau 3 → 4       | 3                                            | 6               |
| Niveau N → N + 1   | N                                            | N × (N + 1) / 2 |

À chaque passage de niveau, les statistiques du personnage augmentent (selon sa classe) et il récupère une partie de ses points de vie.

### B.1 Préparer le projet

- Créer un projet nommé `battle-royale` avec `create-vue`
- Personnaliser `index.html` (langue, titre, meta description, favicon)
- Nettoyer `App.vue` et afficher le nom de votre jeu

### B.2 La classe mère `Character`

- Créer un dossier `src/models/` qui contiendra les classes du jeu
- Écrire une interface `IStats` avec les six statistiques décrites plus haut
- Écrire une classe **abstraite** `Character` avec :
  - des propriétés : identifiant, nom, statistiques, points de vie actuels, niveau, nombre de kills (total et depuis le dernier niveau)
  - un constructeur qui reçoit le nom et les statistiques de départ
  - un getter `isAlive`
  - une méthode `attack(target: Character): number` qui calcule les dégâts selon la formule ci-dessus, les inflige à la cible et retourne les dégâts infligés
  - une méthode `takeDamage(amount: number): number` qui retire des points de vie (jamais en dessous de 0) et retourne les dégâts réellement subis
  - une méthode `registerKill()` qui incrémente les compteurs et appelle `levelUp()` quand la règle de niveau est atteinte
  - une méthode `levelUp()` qui augmente le niveau, remet à zéro le compteur de kills du niveau, soigne le personnage et appelle la méthode abstraite `applyLevelBonus()`
  - une méthode abstraite `applyLevelBonus(): void`, chaque classe fille décidant quelles statistiques augmentent
- Le tirage aléatoire des dégâts et du critique est isolé dans des méthodes `protected` (par exemple `rollDamage()` et `isCriticalStrike()`), pour pouvoir être réutilisé ou redéfini dans les classes filles
- Les propriétés qui ne doivent pas être modifiées depuis l'extérieur sont `protected` ou `readonly`

### B.3 Les classes filles

Créer les **quatre** classes qui héritent de `Character`, chacune avec ses statistiques de départ (tableau ci-dessus) et son propre bonus de niveau :

- `Warrior` : son bonus de niveau porte surtout sur les points de vie et la défense
- `Mage` : `attack()` a une chance de lancer un sort qui ignore la défense de la cible ; on part sur une chance de 3% par niveau du personnage
- `Rogue` : critiques à ×2 (`criticalStrikePercent` à 200) ; il gagne 1% de critical chance en montant de niveau
- `Paladin` : `takeDamage()` : pourcentage de 3% par niveau de réduire les dégâts de 1 point par niveau du paladin, et il se soigne un peu à chaque kill (redéfinition de `registerKill()` en appelant `super`) de 15% de sa vie totale

Contraintes :

- Utiliser `super` dans les constructeurs et dans au moins une méthode redéfinie
- Ajouter un getter abstrait `className` (ou équivalent) pour afficher le nom de la classe dans l'interface
- Aucune condition du type `if (character instanceof Mage)` dans le code du combat : c'est le **polymorphisme** qui fait le travail


- Lors de la montée de niveau :

| Classe    | `lifePoint` | `attackMin` | `attackMax` | `defense` | `criticalStrikeChance` |
| --------- | ----------- | ----------- | ----------- | --------- | ---------------------- | 
| `Warrior` | +20         | +2          | +2          | +1 (tous les 2 niveaux)      | +0.5 par niveau                     |
| `Mage`    | +8         | +4          | +4        | +1 (tous les 4 niveaux)        | +1 par niveau                     |
| `Rogue`   | +10          | +3          | +3          | +1 (tous les 3 niveaux)       | +1 par niveau                       |
| `Paladin` | +16         | +2          | +2          | +1 (tous les 2 niveaux)         | +0.5 par niveau                      |


### B.4 Générer les participants

- Écrire une fonction `generateFighters(count: number): Character[]` qui crée des personnages de classes tirées au hasard, avec des noms tirés d'une liste
- Les noms doivent être uniques dans une même partie
- Créer un composant `FighterCard` qui affiche un personnage reçu en prop typée et obligatoire : nom, classe, niveau, kills, statistiques, barre de vie
- La barre de vie est un composant `HealthBar` dont la largeur est proportionnelle aux points de vie restants, et dont la couleur change selon le pourcentage (vert, orange, rouge)
- Un personnage éliminé reste affiché mais grisé

### B.5 L'arène (Options API)

- Créer un composant `ArenaView`, écrit en **Options API**, enfant de `App.vue`
- Au démarrage, générer **20 participants** et les afficher sous forme de grille de `FighterCard`
- Un bouton « Tour suivant » joue un tour complet :
  - l'ordre de passage des personnages vivants est tiré au hasard à chaque tour
  - chacun attaque un adversaire vivant tiré au hasard (jamais lui-même)
  - si la cible meurt, l'attaquant appelle `registerKill()`
  - un personnage mort pendant le tour ne joue plus
- Afficher le numéro du tour et le nombre de survivants
- Afficher un journal de combat (composant `CombatLog`) : attaques (en signalant les coups critiques), éliminations, montées de niveau, la ligne la plus récente en haut
- Les coups critiques, les éliminations et les montées de niveau sont mis en évidence dans le journal

> Astuce : Vue rend réactifs les objets placés dans `data`, y compris les instances de classe. Les méthodes qui modifient `this` mettent donc bien à jour l'affichage, à condition d'appeler les méthodes **sur les objets réactifs** (ceux du tableau de `data`) et non sur une copie conservée ailleurs.

### B.6 Fin de partie

- Quand il ne reste qu'un survivant, désactiver « Tour suivant » et afficher le vainqueur
- Afficher un classement final : ordre d'élimination inversé (le vainqueur en premier), avec niveau et kills de chacun
- Un bouton « Nouvelle partie » régénère 20 participants et remet tout à zéro

### B.7 Pour aller plus loin

- Ajouter un mode « Lecture automatique » qui joue un tour toutes les secondes, avec un bouton pause
- Permettre de choisir le nombre de participants (de 2 à 50) avant la partie
- Ajouter un niveau d'héritage supplémentaire (par exemple `Necromancer extends Mage`, qui soigne ses points de vie à chaque kill)
- Ajouter des statistiques de fin de partie : classe la plus victorieuse, plus gros coup porté, nombre de critiques, etc.
