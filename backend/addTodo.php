<?php

header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

require_once "db.php";

$title = $_POST["title"];

$sql = "INSERT INTO todo (title)
        VALUES (:title)";

$stmt = $conn->prepare($sql);

$stmt->execute([
    ":title" => $title
]);

header("Content-Type: application/json");

echo json_encode([
    "success" => true
]);