<?php

/**
 * Hier komt het formulier waarmee je iets gaat aanmaken.
 */


require_once __DIR__ . '/../config/conn.php';
?>

<?php include $base_path . 'includes/head.php'; ?>

<body>
    <?php include $base_path . 'includes/header.php'; ?>
    <main>
        <form method="post" action="<?= $base_url ?>controller/gamesController.php">
            <div>
                <label>Naam:</label>
                <input type="text" name="naam" class="" required>
            </div>
        </form>
    </main>
    <!-- <div id="toasts">
        
    </div> -->

    <?php include $base_path . 'includes/footer.php'; ?>
</body>

</html>