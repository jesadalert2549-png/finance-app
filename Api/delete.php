<?php
require_once 'config.php';

// รับข้อมูลที่ส่งมาจาก JavaScript
$data = json_decode(file_get_contents('php://input'), true);
$id   = (int)$data['id'];

if ($id > 0) {
    $sql    = "DELETE FROM categories WHERE id = $id";
    $result = mysqli_query($conn, $sql);
    echo json_encode(['success' => $result]);
} else {
    echo json_encode(['error' => 'id ไม่ถูกต้อง']);
}
?>