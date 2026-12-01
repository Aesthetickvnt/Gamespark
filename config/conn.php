<?php
require_once 'config.php';

try {

$dbh = new PDO("mysql:host=$dbhost;dbname=$dbname;charset=utf8mb4", $dbuser, $dbpass);
}catch (PDOException $e){
    echo "Error!: " . $e->getMessage() . "<br/>";
 die();
 }
?>