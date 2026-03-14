<?php
require_once 'config.php';

// รับข้อมูลที่ส่งมาจาก JavaScript
$data = json_decode(file_get_contents('php://input'), true);
$type = $data['type'] ?? '';

// ถ้าเป็นการบันทึกรายได้
if ($type === 'income') {
    $income = (float)$data['income'];
    $sql    = "UPDATE settings SET monthly_income = $income WHERE id = 1";
    mysqli_query($conn, $sql);
    echo json_encode(['success' => true]);

// ถ้าเป็นการเพิ่มหมวดใหม่
} elseif ($type === 'add_category') {
    $name   = mysqli_real_escape_string($conn, $data['name']);
    $amount = (float)$data['amount'];
    $color  = mysqli_real_escape_string($conn, $data['color']);
    $sql    = "INSERT INTO categories (name, amount, color) VALUES ('$name', $amount, '$color')";
    mysqli_query($conn, $sql);
    echo json_encode(['success' => true, 'id' => mysqli_insert_id($conn)]);

// ถ้าเป็นการแก้ไขจำนวนเงินหมวด
} elseif ($type === 'update_category') {
    $id     = (int)$data['id'];
    $amount = (float)$data['amount'];
    $sql    = "UPDATE categories SET amount = $amount WHERE id = $id";
    mysqli_query($conn, $sql);
    echo json_encode(['success' => true]);

} else {
    echo json_encode(['error' => 'ไม่รู้จัก type นี้']);
}
?>