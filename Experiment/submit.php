<?php

$conn = new mysqli("localhost", "root", "", "portfolio");

if ($conn->connect_error) {
    die("DB Error");
}

if ($_SERVER["REQUEST_METHOD"] == "POST") {

    $name = $_POST['name'];
    $email = $_POST['email'];
    $message = $_POST['message'];

    $stmt = $conn->prepare("INSERT INTO messages (name, email, message) VALUES (?, ?, ?)");
    $stmt->bind_param("sss", $name, $email, $message);

    if ($stmt->execute()) {
        echo "success"; // 🔥 IMPORTANT
    } else {
        echo "error";
    }

    $stmt->close();
}

$conn->close();
?>