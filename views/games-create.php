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
                <label>URL:</label>
                <input type="text" name="url" class="" required>
                <label>Platform:</label>
                <select name="platform">
                    <option></option>
                </select>
                <label>Genre:</label>
                <select name="genre">
                    <option></option>
                </select>
                <label>release jaar:</label>
                <input type="date" name="release_jaar" class="" required>
                <label>status:</label>
                <select name="status">
                    
                    <option></option>
                </select>
                <label>Rating:</label>
                <select name="rating">
                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                    <option value="4">4</option>
                    <option value="5">5</option>
                </select>
                <label>Notitie:</label>
                <textarea name="notitie"></textarea>
                <label>Aangeraden door:</label>
                <input type="text" name="url" class="" required>
                <br><br>
                <input type="submit" name="Aanmaken">
            </div>
        </form>
    </main>
    <!-- <div id="toasts">
        
    </div> -->

    <?php include $base_path . 'includes/footer.php'; ?>
</body>

</html>