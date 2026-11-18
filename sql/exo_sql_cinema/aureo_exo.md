# Exo SQL avancé — Billetterie de cinéma

> ⚠️ Deux noms viennent de l'UML et sont des **mots réservés SQL** : ils doivent
> **toujours** être écrits entre backticks → la table `` `order` `` et la colonne `` `row` `` (table `seat`).

## Triggers

### 1. Mettre à jour automatiquement la date de modification d'un film

Avant de faire ce trigger vous devez passer cette requête :
```sql
ALTER TABLE movie
ADD COLUMN updated_at DATETIME DEFAULT NULL;
```

Faire un **trigger** `BEFORE UPDATE` sur `movie` qui met automatiquement la colonne `updated_at`
à la date courante à chaque modification de la fiche film (back-office).

```sql
DELIMITER //
CREATE TRIGGER movie_before_update
    BEFORE UPDATE
    ON movie
    FOR EACH ROW
BEGIN
    SET NEW.updated_at = NOW();
END //
DELIMITER ;
```

### 2. Générer automatiquement le code d'un billet

Faire un **trigger** `BEFORE INSERT` sur `ticket` qui, si la colonne `code` est vide (`NULL` ou `''`),
la remplit automatiquement au format `TCK-<screening_id>-<seat_id>` (ex : `TCK-42-1057`).
- On en profite pour positionner `created_at = NOW()` si aucune date n'est fournie.

```sql
DELIMITER //
DROP TRIGGER IF EXISTS ticket_before_insert //
CREATE TRIGGER ticket_before_insert
    BEFORE INSERT ON ticket FOR EACH ROW
BEGIN
    IF NEW.code IS NULL OR NEW.code = "" THEN
	   	SET NEW.code = CONCAT("TCK-", NEW.screening_id, "-", NEW.seat_id);
    END IF;
    IF NEW.created_at IS NULL THEN
        SET NEW.created_at = NOW();
    END IF;
END //
DELIMITER ;
```

```sql
INSERT INTO ticket (order_id, screening_id, seat_id) VALUES (1, 42, 1057);
```

---

## Procédures stockées

### 1. Total d'une commande — `getOrderTotal`

Faire une **procédure stockée** qui prend en paramètre un **id de commande** (`order`) et affiche
le **montant total** de cette commande.
- Le prix d'un billet est celui de la **salle** de la séance (`room.price`, via `ticket → screening → room`).
- Afficher le total au format `"xx,xx€"` (les prix sont stockés en **centimes**).
- Sert à la page **panier / confirmation de commande**.

```sql
DELIMITER //
DROP PROCEDURE IF EXISTS getOrderTotal //
CREATE PROCEDURE getOrderTotal(idOrder INT)
BEGIN
SELECT CONCAT(FORMAT(COALESCE(SUM(r.price), 0) / 100, 2, 'fr_FR'), '€') AS total_commande
FROM ticket t
    JOIN screening s ON s.id = t.screening_id
    JOIN room r ON r.id = s.room_id
WHERE t.order_id = idOrder;
END //
DELIMITER ;
```
```sql
CALL getOrderTotal(1);
```

### 2. Places disponibles d'une séance — `getAvailableSeats`

Faire une **procédure stockée** qui prend en paramètre un **id de séance** et affiche le **nombre de places encore disponibles**.
- Disponibles = capacité de la salle (nombre de `seat`) − nombre de billets déjà vendus pour cette séance.
- Sert à l'**API de la page séance** (activer/désactiver le bouton « Réserver »).
- **Bonus** : faire une variante qui **liste les sièges libres** (`row` + `number`) plutôt que de les compter.

```sql
DELIMITER //
DROP PROCEDURE IF EXISTS getAvailableSeats //
CREATE PROCEDURE getAvailableSeats(idScreening INT)
BEGIN
SELECT
        (SELECT COUNT(*) FROM seat WHERE room_id = s.room_id) AS total_places,
        (SELECT COUNT(*) FROM ticket WHERE screening_id = s.id) AS places_prises,
        (
            (SELECT COUNT(*) FROM seat WHERE room_id = s.room_id)
                -
            (SELECT COUNT(*) FROM ticket WHERE screening_id = s.id)
        ) AS places_disponibles
FROM screening s
WHERE s.id = idScreening;
END //
DELIMITER ;
```

```sql
DELIMITER //
DROP PROCEDURE IF EXISTS getAvailableFreeSeats //
CREATE PROCEDURE getAvailableFreeSeats(idScreening INT)
BEGIN
SELECT se.id, se.`row`, se.number
FROM seat se
         JOIN screening sc ON sc.room_id = se.room_id
WHERE sc.id = idScreening
  AND se.id NOT IN (
    SELECT t.seat_id
    FROM ticket t
    WHERE t.screening_id = idScreening
);
END //
DELIMITER ;
```

### 3. Récapitulatif d'un utilisateur — `getUserSummary`

Faire une **procédure stockée** qui prend en paramètre un **id d'utilisateur** et affiche
son **nombre de commandes** et le **total dépensé** (au format `"xx,xx€"`).
- Sert à l'**espace client** et au back-office marketing.

```sql
DELIMITER //
DROP PROCEDURE IF EXISTS getUserSummary //
CREATE PROCEDURE getUserSummary(idUser INT)
BEGIN
SELECT
    COUNT(o.id) AS nombre_commandes,
    CONCAT(FORMAT(COALESCE((
                            SELECT SUM(r.price)
                            FROM `order` ord
                                JOIN ticket t ON t.order_id = ord.id
                                JOIN screening s ON s.id = t.screening_id
                                JOIN room r ON r.id = s.room_id
                            WHERE ord.user_id = idUser
                            ),0) / 100, 2, 'fr_FR'), '€'
                            ) AS total_depense
FROM `order` o
WHERE o.user_id = idUser;
END //
DELIMITER ;
```

---

## Transaction

### Réservation de plusieurs places

Avant cet exercice, on protège la base contre la double réservation avec une **contrainte** :
```sql
ALTER TABLE ticket
ADD CONSTRAINT uq_ticket_seat_screening UNIQUE (screening_id, seat_id);
```

Écrire une **transaction** qui réserve plusieurs places pour une même séance :
1. créer une nouvelle ligne dans `` `order` `` pour l'utilisateur ;
2. insérer un `ticket` par siège choisi.

```sql
START TRANSACTION;
INSERT INTO `order` (user_id, created_at)
VALUES (p_user_id, NOW());
SET @new_order_id = LAST_INSERT_ID();
INSERT INTO ticket (order_id, screening_id, seat_id)
VALUES
    (@new_order_id, p_screening_id, p_seat_id_1),
    (@new_order_id, p_screening_id, p_seat_id_2);
COMMIT; 
```

- Tester un scénario qui **réussit** (sièges libres) et un scénario qui **échoue** (au moins un siège déjà vendu).

```sql
SET @user_id = 1;
SET @screening_id = 42;
SET @seat_1 = 10;
SET @seat_2 = 11;

START TRANSACTION;
INSERT INTO `order` (user_id, created_at)
VALUES (@user_id, NOW());
SET @new_order_id = LAST_INSERT_ID();
INSERT INTO ticket (order_id, screening_id, seat_id)
VALUES
    (@new_order_id, @screening_id, @seat_1),
    (@new_order_id, @screening_id, @seat_2);
COMMIT;
SELECT 'Réservation réussie avec succès !' AS resultat;


SET @user_id = 2;
SET @screening_id = 42;
SET @seat_1 = 10; -- SIÈGE DÉJÀ PRIS
SET @seat_2 = 12;

START TRANSACTION;
INSERT INTO `order` (user_id, created_at)
VALUES (@user_id, NOW());
SET @new_order_id = LAST_INSERT_ID();
INSERT INTO ticket (order_id, screening_id, seat_id)
VALUES
    (@new_order_id, @screening_id, @seat_1),
    (@new_order_id, @screening_id, @seat_2);
ROLLBACK;

SELECT 'Erreur : Un ou plusieurs sièges ne sont plus disponibles. Commande annulée.' AS resultat;
```

---

## Requêtes

> L'objectif : écrire les requêtes qui alimentent réellement **les pages du site** et **les réponses JSON de l'API**.

### 1. (Page d'accueil — à l'affiche)
Afficher les films qui ont **au moins une séance à venir** (`started_at >= NOW()`),
avec leur titre, leur durée et le **nombre de séances à venir**. Trier par nombre de séances décroissant.

```sql
SELECT
    m.title AS movie,
    m.duration AS duration,
    COUNT(s.id) AS nb_seances
FROM screening s
         JOIN movie m ON m.id = s.movie_id
WHERE s.started_at >= NOW()
GROUP BY m.id
ORDER BY nb_seances DESC;
```

### 2. (Fiche film — en-tête)
Pour un film donné, afficher son titre, sa durée, son synopsis, la **liste de ses genres** concaténée
sur une seule ligne (ex : `"Science-Fiction, Action, Aventure"`) et le **nom de son réalisateur**.

```sql
SELECT
    m.title AS movie,
    m.duration AS duration,
    m.synopsis AS synopsis,
    GROUP_CONCAT(t.name SEPARATOR ', ') AS genres,
    s.name AS réalisateur
FROM movie m
         LEFT JOIN movie_tag mt ON mt.movie_id = m.id
         LEFT JOIN tag t ON t.id = mt.tag_id
         LEFT JOIN staff_movie sm ON sm.movie_id = m.id AND sm.role = 'director'
         LEFT JOIN staff s ON s.id = sm.staff_id
GROUP BY m.id;
```

### 3. (Fiche film — casting)
Pour un film donné, afficher la liste de ses **acteurs** (`staff.name`) avec le **personnage** joué
(`staff_movie.movie_role`). N'afficher que les membres dont le rôle est `actor`.

```sql
 
```

### 4. (Fiche film — séances)
Pour un film donné, afficher ses **prochaines séances** : date/heure, langue, nom du cinéma et nom de la salle.
Trier par date croissante.

```sql
 
```

### 5. (Page cinéma — programme)
Pour un cinéma donné, afficher le **programme des séances à venir** : titre du film, date/heure,
salle et langue. Trier par film puis par date.

```sql
 
```

### 6. (Page séance — plan de salle)
Pour une séance donnée, afficher **tous les sièges de la salle** avec leur statut :
le `row`, le `number`, et `"Occupé"` ou `"Libre"` selon qu'un billet existe ou non pour ce siège sur cette séance.

```sql
 
```

### 7. (Billet / confirmation de commande)
Afficher le **détail d'une commande** : pour chaque billet → titre du film, date de la séance,
cinéma, salle, place (`row` + `number`) et **prix unitaire** au format `"xx,xx€"`.

```sql
 
```

### 8. (Espace client — mes commandes)
Pour un utilisateur donné, afficher l'**historique de ses commandes** : numéro (id) de commande,
date, **nombre de places** et **montant total** de la commande au format `"xx,xx€"`. Trier par date décroissante.

```sql
 
```

### 9. (API — top films)
Afficher le **top 10 des films les plus vendus** (en nombre de billets vendus), avec le titre et le total de billets.

```sql
 
```

### 10. (Dashboard — chiffre d'affaires par cinéma)
Afficher, par **cinéma**, le **chiffre d'affaires** généré (somme des prix des billets vendus),
au format `"xx,xx€"`. Trier du plus gros au plus petit.

```sql
 
```

### 11. (Dashboard — taux de remplissage)
Afficher, pour chaque séance **passée**, son **taux de remplissage** en pourcentage
(`billets vendus / capacité de la salle * 100`). Afficher film, date et taux. Trier par taux décroissant.

```sql
 
```

### 12. (Dashboard — CA par genre)
Afficher le **chiffre d'affaires par genre** (`tag`), au format `"xx,xx€"`, trié décroissant.
- Attention : un film ayant plusieurs genres compte dans chacun de ses genres.

```sql
 
```

### 13. (API — répartition des langues)
Afficher la **répartition des séances par langue** (`VF`, `VO`, `VOSTR`) : la langue et le nombre de séances.

```sql
 
```

### 14. (Marketing — relance)
Afficher les utilisateurs **n'ayant jamais passé de commande** (peut être 0 !) :
email, nom et prénom. *Cible d'une campagne de relance.*

```sql
 
```

### 15. (Stat — inscriptions par domaine)
Compter les utilisateurs regroupés par **domaine d'email** (ex : `"gmail.com"`, `"yahoo.fr"`, etc.),
trié du plus fréquent au moins fréquent.

```sql
 
```

### 16. (Stat — inscriptions par année)
Afficher, par **année**, le nombre d'utilisateurs inscrits (d'après `created_at`).

```sql
 
```

### 17. (Stat — réalisateurs)
Afficher, par **réalisateur**, le **nombre de films** réalisés (rôle `director`), trié décroissant.

```sql
 
```

### 18. (Catalogue — films jamais projetés)
Afficher le ou les films qui **n'ont jamais eu de séance** (peut être 0 !).

```sql
 
```

### 19. (Finance — panier moyen)
Afficher le **panier moyen** : le montant moyen d'une commande, au format `"xx,xx€"`.

```sql
 
```

### 20. (Back-office — meilleur client)
Afficher le **top 5 des clients** ayant **dépensé le plus** : email, nombre de commandes et total dépensé
au format `"xx,xx€"`. Trier par total décroissant.

```sql
 
```
