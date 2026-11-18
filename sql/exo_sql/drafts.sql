CREATE VIEW purchase_v AS
SELECT p.id         AS purchase_id,
       p.created_at AS purchase_created_at,
       p.number     AS purchase_number,
       p.status     AS purchase_status,

       u.email      AS user_email,
       u.first_name AS user_first_name,
       u.last_name  AS user_last_name,

       a.city       AS address_city,
       a.country    AS address_country,
       a.extra_line AS address_extra_line,
       a.first_name AS address_first_name,
       a.last_name  AS address_last_name,
       a.line       AS address_line,
       a.phone      AS address_phone,
       a.zip_code   AS address_zip_code,

       pr.quantity  AS product_quantity,
       pr.price     AS purchase_product_price,
       prod.label   AS product_name

FROM `purchase` p
         JOIN `user` u ON p.user_id = u.id
         JOIN `address` a ON p.address_id = a.id
         JOIN `purchase_product` pr ON p.id = pr.purchase_id
         JOIN `product` prod ON pr.product_id = prod.id;

----------------------------------------------------------------------

DELIMITER
|

CREATE TRIGGER user_after_update_anonymize_address
    AFTER UPDATE
    ON user
    FOR EACH ROW
BEGIN
    IF NEW.is_active = 0 AND OLD.is_active = 1 THEN
    UPDATE address
    SET first_name = 'Anonyme',
        last_name  = 'Anonyme',
        line       = 'Anonyme',
        extra_line = NULL,
        city       = 'Anonyme',
        zip_code   = '00000',
        country    = 'Anonyme',
        phone      = '0000000000'
    WHERE user_id = NEW.id;
END IF;
END
|

DELIMITER ;

----------------------------------------------------------------------

PREPARE get_purchase_details
    FROM 'SELECT
    p.*,
    pp.*
FROM purchase p
    INNER JOIN purchase_product pp ON p.id = pp.purchase_id
WHERE p.id = ?';

SET
@purchase_id = 1;

EXECUTE get_purchase_details USING @purchase_id;

DEALLOCATE PREPARE get_purchase_details;

----------------------------------------------------------------------

DELIMITER
//
DROP PROCEDURE IF EXISTS GetOrdersCountPerUser //
CREATE PROCEDURE GetOrdersCountPerUser()
BEGIN
SELECT u.first_name,
       u.last_name,
       COUNT(p.id) AS nombre_commandes
FROM user u
         LEFT JOIN purchase p ON u.id = p.user_id
GROUP BY u.id
ORDER BY nombre_commandes DESC;
END
//

DELIMITER ;

----------------------------------------------------------------------

DELIMITER
//

CREATE PROCEDURE GetUserOrdersDetail(IN p_user_id BIGINT)
BEGIN
SELECT u.id        AS user_id,
       u.first_name,
       u.last_name,
       COUNT(p.id) AS nombre_total_commandes
FROM user u
         LEFT JOIN purchase p ON u.id = p.user_id
WHERE u.id = p_user_id
GROUP BY u.id, u.first_name, u.last_name;

SELECT p.id                        AS purchase_id,
       p.number                    AS purchase_number,
       p.status,
       SUM(pp.price * pp.quantity) AS total_commande
FROM purchase p
         LEFT JOIN purchase_product pp ON p.id = pp.purchase_id
WHERE p.user_id = p_user_id
GROUP BY p.id, p.number, p.status;
END
//

DELIMITER ;

----------------------------------------------------------------------

-- Requêtes

-- 1. Compter les emails des utilisateurs (table user) regroupées par domaine (ex: "gmail.com", "yahoo.fr", etc)

SELECT SUBSTRING_INDEX(email, '@', -1) AS domaine,
       COUNT(*)                        AS nombre_utilisateurs
FROM user
GROUP BY domaine
ORDER BY nombre_utilisateurs DESC;

-- 2. Afficher par années le nombre d'utilisateur (table user) inscrit

SELECT
    YEAR(created_at) AS annee,
    COUNT(*) AS nombre_utilisateurs
FROM user
GROUP BY annee
ORDER BY annee DESC;

-- 3. Compter les produits (table product) étant fait en "Copper"

SELECT COUNT(*) AS nombre_produits_copper
FROM product
WHERE description LIKE '%Copper%'
   OR label LIKE '%Copper%';

-- 4. Afficher le/les produits (table product) n'ayant jamais été acheté (cela peut être 0 !)

SELECT p.*
FROM product p
         LEFT JOIN purchase_product pp ON p.id = pp.product_id
WHERE pp.product_id IS NULL;

-- 5. Afficher le total des commandes (table purchase) au format "xx,xx€" - Les montants sont en centimes en base de données

SELECT
    p.id AS purchase_id,
    p.number AS purchase_number,
    CONCAT(FORMAT(SUM(pp.price * pp.quantity) / 100, 2, 'fr_FR'),'€') AS total_commande
FROM purchase p
         LEFT JOIN purchase_product pp ON p.id = pp.purchase_id
GROUP BY p.id
ORDER BY SUM(pp.price * pp.quantity) DESC;

-- 6. Afficher le/les adresses (table address) n'ayant jamais été utilisé (cela peut être 0 !)

SELECT a.*
FROM address a
         LEFT JOIN purchase p ON a.id = p.address_id
WHERE p.address_id IS NULL;

-- 7. Afficher le/les produits (table product) avec leur image par défaut (table image, colonne is_default)

SELECT
    p.*
FROM product p
         LEFT JOIN image i ON p.id = i.product_id AND i.is_default = 1;

-- 8. Afficher les informations suivantes :
-- user.email
-- purchase.number
-- purchase.created_at
-- address - concaténation d'une vraie ligne d'adresse (lastname, firstname, line, zipcode, city)
-- total (total de la commande au format "xx,xx€")
-- Trier par created_at

SELECT
    u.email,
    p.number,
    p.created_at,
    CONCAT_WS(' ', a.line, a.zip_code, a.city, a.country) AS address,
    CONCAT(
            FORMAT(SUM(pp.price * pp.quantity) / 100, 2, 'fr_FR'),
            '€'
    ) AS total
FROM purchase p
         JOIN user u ON p.user_id = u.id
         JOIN address a ON p.address_id = a.id
         LEFT JOIN purchase_product pp ON p.id = pp.purchase_id
GROUP BY
    p.id
ORDER BY p.created_at DESC;

-- 9. Afficher par marque (table brand) le nombre de produits vendus

SELECT
    b.id AS brand_id,
    b.label AS brand_label,
    COALESCE(SUM(pp.quantity), 0) AS total_produits_vendus
FROM brand b
         LEFT JOIN product p ON b.id = p.brand_id
         LEFT JOIN purchase_product pp ON p.id = pp.product_id
GROUP BY b.id
ORDER BY total_produits_vendus DESC;

-- 10. Afficher le ou les produits (table product) les plus vendus. Il faut prendre en compte la quantité...

SELECT product.*, COALESCE(SUM(pp.quantity), 0) AS nbVentes
FROM product
         LEFT JOIN purchase_product pp ON pp.product_id = product.id
GROUP BY product.id
HAVING nbVentes = (
    SELECT COALESCE(SUM(pp.quantity), 0) AS nb_product
    FROM product p
             LEFT JOIN purchase_product pp ON pp.product_id = p.id
    GROUP BY p.id
    ORDER BY `nb_product` DESC
    LIMIT 1
    );

-- 11. Compter le nombre d'utilisateur par département (on a le département par les deux premiers chiffres de address.zipCode), un utilisateur qui possède plusieurs adresses compte pour 1 pour chaque adresse

SELECT
    LEFT(a.zip_code, 2) AS departement,
    COUNT(a.user_id) AS nombre_utilisateurs
FROM address a
    JOIN user u ON a.user_id = u.id
GROUP BY departement;


