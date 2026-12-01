<?php

/**
 * Hier komt de home pagina.
 */

require_once 'config/conn.php';
?>

<?php include "includes/head.php"; ?>

<body>
    <header>
        <div class="bar">
            <div class="logo">Game<span>Spark</span></div>
            <nav><a href="#games" id="n-games">Games</a><a href="#over-ons" id="n-over">Over ons</a></nav>
        </div>
    </header>
    <main id="app"></main>
    <div id="toasts"></div>

    <?php include "includes/footer.php"; ?>
</body>

</html>