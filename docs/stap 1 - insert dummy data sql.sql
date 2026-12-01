-- Dummy data voor database `gamespark2`
-- Overgenomen uit de JavaScript-prototype (PLAT, GEN, STAT en de startgames)

START TRANSACTION;

-- --------------------------------------------------------
-- Platforms
-- --------------------------------------------------------
INSERT INTO `platform` (`id`, `naam`) VALUES
(1, 'PC'),
(2, 'PlayStation'),
(3, 'Xbox'),
(4, 'Nintendo Switch'),
(5, 'Mobiel');

-- --------------------------------------------------------
-- Genres
-- --------------------------------------------------------
INSERT INTO `genre` (`id`, `naam`) VALUES
(1, 'Actie'),
(2, 'Avontuur'),
(3, 'Racing'),
(4, 'Rollenspel'),
(5, 'Simulatie'),
(6, 'Strategie'),
(7, 'Puzzel'),
(8, 'Sport');

-- --------------------------------------------------------
-- Statussen
-- --------------------------------------------------------
INSERT INTO `status` (`id`, `naam`) VALUES
(1, 'In bezit'),
(2, 'Speelt nu'),
(3, 'Uitgespeeld'),
(4, 'Wishlist');

-- --------------------------------------------------------
-- Games
-- platform/genre/status verwijzen naar de id's hierboven.
-- releasejaar is een DATE-kolom, dus het jaar wordt opgeslagen als 1 januari.
-- --------------------------------------------------------
INSERT INTO `games` (`id`, `naam`, `url`, `platform`, `genre`, `releasejaar`, `status`, `rating`, `notitie`, `aangeraden_door`) VALUES
(1, 'God of War',     '', 2, 1, '2018-01-01', 1, 5, '',                    ''),
(2, 'Hollow Knight',  '', 1, 2, '2017-01-01', 2, 4, 'Moeilijk maar mooi.', 'Sam'),
(3, 'Stardew Valley', '', 1, 5, '2016-01-01', 3, 5, '',                    '');

COMMIT;
