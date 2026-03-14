<?php
// ตั้งค่าเชื่อมต่อฐานข้อมูล
$host     = 'localhost';
$username = 'root';
$password = '';
$database = 'finance_app';

// เชื่อมต่อ MySQL
$conn = mysqli_connect($host, $username, $password, $database);

// ถ้าเชื่อมต่อไม่ได้ให้หยุดและแสดง error
if (!$conn) {
    die(json_encode([
        'error' => 'เชื่อมต่อฐานข้อมูลไม่ได้: ' . mysqli_connect_error()
    ]));
}

// บอกให้ใช้ภาษาไทยได้
mysqli_set_charset($conn, 'utf8mb4');

// อนุญาตให้ JavaScript เรียกใช้ API ได้
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, DELETE');
?>