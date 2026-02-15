<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Sign Up</title>

    <link rel="stylesheet" href="home.css">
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
$name = $email = $password = $cpassword = $age = $phone = $gender = "";
$errors = [];

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    // Name
    if (empty($_POST["name"])) {
        $errors["name"] = "Name is Required";
    } else {
        $name = $_POST["name"];
        if (strlen($name) < 3) {
            $errors["name"] = "Name must be at least 3 characters";
        }
    }

    // Email
    if (empty($_POST["email"])) {
        $errors["email"] = "Email is Required";
    } else {
        $email = $_POST["email"];
        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
            $errors["email"] = "Invalid Email Format";
        }
    }

    // Age
    if (empty($_POST["age"])) {
        $errors["age"] = "Age is Required";
    } else {
        $age = $_POST["age"];
        if ($age < 18) {
            $errors["age"] = "Age must be 18 or above";
        }
    }

    // Phone
    if (empty($_POST["phone"])) {
        $errors["phone"] = "Phone Number is Required";
    } else {
        $phone = $_POST["phone"];
        if (strlen($phone) != 10) {
            $errors["phone"] = "Phone number must be 10 digits";
        }
    }

    // Gender
    if (empty($_POST["gender"])) {
        $errors["gender"] = "Gender is Required";
    } else {
        $gender = $_POST["gender"];
    }

    // Password
    if (empty($_POST["password"])) {
        $errors["password"] = "Password is Required";
    } else {
        $password = $_POST["password"];
        if (strlen($password) < 6) {
            $errors["password"] = "Password must be at least 6 characters";
        }
    }

    // Confirm Password
    if (empty($_POST["cpassword"])) {
        $errors["cpassword"] = "Confirm Password is Required";
    } else {
        $cpassword = $_POST["cpassword"];
        if ($password != $cpassword) {
            $errors["cpassword"] = "Passwords do not match";
        }
    }

    // Success
    if (empty($errors)) {
        echo "<h2 class='success'>Account Created Successfully</h2>";

        //Creating table and saving data start

        $server = "localhost";
        $username = "root";
        $user_password = $password;
        $db_password = "";

        $database = "sample_database_1";

        $conn = mySqli_connect($server, $username, $db_password, $database);

        if (!$conn) {
            die(
                "Sorry Connection Establishing Process Interrupted" .
                    mysqli_connect_error()
            );
            echo "<br/>";
        } else {
            $main_table = "tests01";

            $sql = "CREATE TABLE IF NOT EXISTS tests01(id INT AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(40), email VARCHAR(100),password VARCHAR(255),
            age INT, phone VARCHAR(10), gender VARCHAR(10))";
            $result = mysqli_query($conn, $sql);

            if ($result) {
                $insert = "INSERT INTO tests01 (name,email,password,age,phone,gender)
VALUES ('$name','$email','$user_password','$age','$phone','$gender');";
                $insert_result = mysqli_query($conn, $insert);

                if ($insert_result) {
                } else {
                    echo "Problem occurred while inserting row<br/>\n";
                }
            } else {
                die(
                    "Problem Occurred While Creating Table Because Of Error ~~> " .
                        mysqli_error($conn)
                );
            }
            mysqli_close($conn);

            echo "<br/>";
        }

        //Creating table and saving data end
        $name = $email = $password = $cpassword = $age = $phone = $gender = "";
    }
}
?>

<!doctype html>
<html>
<head>
    <title>Signup</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

<div class="container">
    <h1>Create Account</h1>

    <form method="post">

        <div class="form-group">
            <label>Name</label>
            <input type="text" name="name" value="<?= $name ?>">
            <span class="error"><?= $errors["name"] ?? "" ?></span>
        </div>

        <div class="form-group">
            <label>Email</label>
            <input type="text" name="email" value="<?= $email ?>">
            <span class="error"><?= $errors["email"] ?? "" ?></span>
        </div>

        <div class="form-group">
            <label>Age</label>
            <input type="number" name="age" value="<?= $age ?>">
            <span class="error"><?= $errors["age"] ?? "" ?></span>
        </div>

        <div class="form-group">
            <label>Phone</label>
            <input type="text" name="phone" value="<?= $phone ?>">
            <span class="error"><?= $errors["phone"] ?? "" ?></span>
        </div>

        <div class="form-group">
            <label>Gender</label>
            <input type="radio" name="gender" value="Male" <?= $gender == "Male"
                ? "checked"
                : "" ?>> Male
            <input type="radio" name="gender" value="Female" <?= $gender ==
            "Female"
                ? "checked"
                : "" ?>> Female
            <br>
            <span class="error"><?= $errors["gender"] ?? "" ?></span>
        </div>

        <div class="form-group">
            <label>Password</label>
            <input type="password" name="password">
            <span class="error"><?= $errors["password"] ?? "" ?></span>
        </div>

        <div class="form-group">
            <label>Confirm Password</label>
            <input type="password" name="cpassword">
            <span class="error"><?= $errors["cpassword"] ?? "" ?></span>
        </div>

        <button type="submit">Sign Up</button>

    </form>
    <a href="index.php" class="btn">Go to Home for Login</a>

</div>

</body>
</html>

</body>
</html>