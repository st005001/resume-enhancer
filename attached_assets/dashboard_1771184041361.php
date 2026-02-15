<!doctype html>
<html>
<head>
    <title>Parking Dashboard</title>
    <link rel="stylesheet" href="home.css">
    <link rel="stylesheet" href="dashboard.css">

</head>
<body>

<div class="navbar">
    <div class="logo">📄 Resume Builder</div>
    <div class="nav-links">
        <a href="index.php">Home</a>
        <a href="nav_about.php">About</a>
        <a href="login.php">Login</a>
        <a href="signup.php">Signup</a>
    </div>
</div>
<br/><br/><br/><br/>

<?php

session_start();

if (!isset($_SESSION["email"])) {
    header("Location: login.php");
    exit();
}
//connecting and retrieving start

$email = $_SESSION["email"];
$db_password = "";
$server = "localhost";
$username = "root";
$database = "sample_database_1";

$conn = mySqli_connect($server, $username, $db_password, $database);

if (!$conn) {
    die(
        "Sorry Connection Establishing Process Interrupted" .
            mysqli_connect_error()
    );
    echo "<br/>";
} else {
    echo "<br/>\n";
    $main_table = "tests01";

    $sql = "SELECT name FROM $main_table WHERE email='$email'";
    $result = mysqli_query($conn, $sql);
    $name = mysqli_fetch_assoc($result);

    if ($name) {
        echo "<div class='container'>";
        echo "<h1>Welcome ".$name['name']." To Resume Smart Maker</h1>";
        echo "<a href='instant_resume.php'><button>Create Instant Resume</button></a>";
        echo "</div>";

    }

    mysqli_close($conn);

    echo "<br/>";

    //connecting and retrieving end
}
?>

</body>
</html>
