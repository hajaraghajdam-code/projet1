<?php

header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

require_once "db.php";

$id = $_POST["id"];

$sql = "UPDATE todo
        SET done = 1 - done
        WHERE id = :id";

$stmt = $conn->prepare($sql);

$stmt->execute([
    ":id" => $id
]);

header("Content-Type: application/json");

echo json_encode([
    "success" => true
]);