<?php
// Enable strict error reporting (development only)
error_reporting(E_ALL);
ini_set('display_errors', 1);

// Helper function for sanitization
function clean($data)
{
    return htmlspecialchars(trim($data));
}

// 1. Check request method
if ($_SERVER["REQUEST_METHOD"] != "POST") {
    die("Invalid Request");
}

// 2. Collect & sanitize inputs
$rollno     = clean($_POST['a'] ?? '');
$fname      = clean($_POST['b'] ?? '');
$lname      = clean($_POST['c'] ?? '');
$father     = clean($_POST['d'] ?? '');
$dob        = $_POST['e'] ?? '';
$mobile     = clean($_POST['f'] ?? '');
$email      = clean($_POST['g'] ?? '');
$password   = $_POST['h'] ?? '';
$gender     = $_POST['i'] ?? '';
$dept       = $_POST['j'] ?? [];
$course     = clean($_POST['k'] ?? '');
$city       = clean($_POST['l'] ?? '');
$address    = clean($_POST['m'] ?? '');

// 3. Validation layer (hard rules)
$errors = [];

if (!preg_match("/^[0-9]+$/", $rollno))
    $errors[] = "Invalid Roll Number";

if (strlen($fname) < 2 || strlen($lname) < 2)
    $errors[] = "Invalid Student Name";

if (!filter_var($email, FILTER_VALIDATE_EMAIL))
    $errors[] = "Invalid Email";

if (!preg_match("/^[0-9]{10}$/", $mobile))
    $errors[] = "Invalid Mobile Number";

if (strlen($password) < 6)
    $errors[] = "Password must be at least 6 characters";

if (empty($gender))
    $errors[] = "Gender not selected";

if (empty($dept))
    $errors[] = "At least one department must be selected";

// 4. File upload validation
if (!isset($_FILES['photo']) || $_FILES['photo']['error'] != 0) {
    $errors[] = "Photo upload failed";
} else {
    $allowed = ['image/jpeg', 'image/png'];
    if (!in_array($_FILES['photo']['type'], $allowed)) {
        $errors[] = "Only JPG and PNG images allowed";
    }
}

// 5. Stop execution if errors exist
if (!empty($errors)) {
    echo "<h3>Form Errors</h3><ul>";
    foreach ($errors as $e) {
        echo "<li>$e</li>";
    }
    echo "</ul>";
    exit;
}

// 6. Secure password hashing
$hashedPassword = password_hash($password, PASSWORD_DEFAULT);

// 7. Upload image
$uploadDir = "uploads/";
if (!is_dir($uploadDir)) {
    mkdir($uploadDir);
}

$fileName = time() . "_" . basename($_FILES["photo"]["name"]);
move_uploaded_file($_FILES["photo"]["tmp_name"], $uploadDir . $fileName);

// 8. Simulated server persistence (DB-ready)
echo "<h2>Registration Successful</h2>";
echo "Roll No: $rollno <br>";
echo "Name: $fname $lname <br>";
echo "Father: $father <br>";
echo "DOB: $dob <br>";
echo "Mobile: +91-$mobile <br>";
echo "Email: $email <br>";
echo "Gender: $gender <br>";
echo "Departments: " . implode(", ", $dept) . "<br>";
echo "Course: $course <br>";
echo "City: $city <br>";
echo "Address: $address <br>";
echo "Photo saved as: $fileName <br>";
?>