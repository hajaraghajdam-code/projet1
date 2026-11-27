<?php

$host = "127.0.0.1";
$dbname = "todolist";
$user = "root";
$password = "";
$port = "3306";

try {

    $conn = new PDO(
        "mysql:host=$host;port=$port;dbname=$dbname;charset=utf8",
        $user,
        $password
    );

    $conn->setAttribute(
        PDO::ATTR_ERRMODE,
        PDO::ERRMODE_EXCEPTION
    );

} catch (PDOException $e) {

    die("Erreur de connexion : " . $e->getMessage());
}