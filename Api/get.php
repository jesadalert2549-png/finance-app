<?php
// ดึง config.php มาใช้
require_once 'config.php';

// ดึงข้อมูลรายได้จากตาราง settings
$income_result = mysqli_query($conn, 'SELECT monthly_income FROM settings WHERE id = 1');
$income_row    = mysqli_fetch_assoc($income_result);

// ดึงข้อมูลหมวดค่าใช้จ่ายทั้งหมด
$cat_result = mysqli_query($conn, 'SELECT * FROM categories ORDER BY id ASC');
$categories = [];

while ($row = mysqli_fetch_assoc($cat_result)) {
    $categories[] = $row;
}

// ส่งข้อมูลกลับเป็น JSON
echo json_encode([
    'income'     => $income_row['monthly_income'],
    'categories' => $categories
]);
?>