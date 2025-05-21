<?php
$servername = "localhost";
$username = "root";
$password = "";
$dbname = "info";

$conn = new mysqli($servername, $username, $password, $dbname);

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

$first_name = $_POST['first_name'];
$last_name = $_POST['last_name'];
$country = $_POST['country'];
$city = $_POST['city'];
$street_address = $_POST['street'];
$phone = $_POST['phone'];
$email = $_POST['email'];

$sql = "INSERT INTO userInfo (FirstName, LastName, Country, City, StreetAddress, PhoneNumber, Email)
        VALUES ('$first_name', '$last_name', '$country', '$city', '$street_address', '$phone', '$email')";

// تنفيذ الأمر
if ($conn->query($sql) === TRUE) {
    echo "Information saved successfully.";
} else {
    echo "Error: " . $sql . "<br>" . $conn->error;
}

// إغلاق الاتصال
$conn->close();
?>
