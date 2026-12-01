<?php

/**
 * Hier komt de home pagina.
 */

require_once 'config/conn.php';
?>
<!DOCTYPE html>
<html lang="nl">

<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
    <title>GameSpark</title>
    <link href="assets/style.css" rel="stylesheet">
</head>

<body>
    <header>
        <div class="bar">
            <div class="logo">Game<span>Spark</span></div>
            <nav><a href="#games" id="n-games">Games</a><a href="#over-ons" id="n-over">Over ons</a></nav>
        </div>
    </header>
    <main id="app"></main>
    <div id="toasts"></div>

    <script src="assets/functions.js"></script>
</body>

</html>