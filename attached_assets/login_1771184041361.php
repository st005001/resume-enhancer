<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Login | Resume Builder</title>
    <link rel="stylesheet" href="home.css">
    <link rel="stylesheet" href="login.css">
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
$error = "";
$email = "";
$user_password = "";

if (isset($_POST["login"])) {

    if (empty($_POST["email"])) {
        $error = "Email is required!";
    } else {
        $email = $_POST["email"];
    }

    if ($error == "") {
        if (empty($_POST["password"])) {
            $error = "Password is required!";
        } else {
            $user_password = $_POST["password"];
        }
    }

    if ($error == "") {

        $server = "localhost";
        $username = "root";
        $db_password = "";
        $database = "sample_database_1";

        $conn = mysqli_connect($server, $username, $db_password, $database);

        if (!$conn) {
            die("DB Connection failed: " . mysqli_connect_error());
        }

        $main_table = "tests01";

        $sql = "SELECT * FROM $main_table
                WHERE email='$email' AND password='$user_password'";

        $result = mysqli_query($conn, $sql);

        if ($result && mysqli_num_rows($result) == 1) {
            $_SESSION["email"] = $email;
            header("Location: dashboard.php");
            exit();
        } else {
            $error = "Invalid email or password";
        }

        mysqli_close($conn);
    }
}
?>

<div class="login-container">
    <h2>🔐 Login</h2>
    <p class="sub-text">Access your Resume Builder account</p>

    <?php if ($error != "") { ?>
        <div class="error"><?php echo $error; ?></div>
    <?php } ?>

    <form method="POST" action="">
        <input type="email" name="email" placeholder="Email address"
            value="<?php echo htmlspecialchars($email); ?>">

        <input type="password" name="password" placeholder="Password">

        <button type="submit" name="login">Login</button>
    </form>

    <div class="links">
        <p>New user?
            <a href="signup.php">Create account</a>
        </p>
        <p>
            <a href="index.php">⬅ Back to Home</a>
        </p>
    </div>
</div>

</body>
</html>
