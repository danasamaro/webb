<?php
$servername = "localhost";
$username = "root"; // change to your DB username
$password = "";     // change to your DB password
$dbname = "billing_db";

// Create connection
$conn = new mysqli($servername, $username, $password, $dbname);

// Check connection
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

// Collect and sanitize input
$first_name = $_POST['first_name'];
$last_name = $_POST['last_name'];
$country = $_POST['country'];
$city = $_POST['city'];
$street_address = $_POST['street_address'];
$phone = $_POST['phone'];
$email = $_POST['email'];
// Insert into database
$sql = "INSERT INTO billing_info (first_name, last_name,country,city, street_address,phone)
        VALUES ('$first_name', '$last_name', '$country','city', '$street_address','phone','email')";

if ($conn->query($sql) === TRUE) {
    echo "Information saved successfully.";
} else {
    echo "Error: " . $sql . "<br>" . $conn->error;
}

$conn->close();
?>

