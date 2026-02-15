<?php
session_start();

if (!isset($_SESSION["email"])) {
    header("Location: login.php");
    exit();
}

$email = $_SESSION["email"];


$server = "localhost";
$username = "root";
$db_password = "";
$database = "sample_database_1";

$conn = mysqli_connect($server, $username, $db_password, $database);

if (!$conn) {
    die("Database Connection Failed");
}

$sql = "SELECT * FROM tests01 WHERE email='$email'";
$result = mysqli_query($conn, $sql);
$user = mysqli_fetch_assoc($result);

mysqli_close($conn);


$objective = "A motivated individual seeking an opportunity to apply my skills and grow professionally.";

$education = [
    "Bachelor of Computer Science – Nagpur University",
    "HSC – St. Xavier's",
    "SSC – St. Xavier's"
];

$technical_skills = [
    "HTML, CSS, JavaScript",
    "PHP & MySQL",
    "Git & GitHub",
    "Basic Linux"
];

$skills = [
    "Problem Solving",
    "Team Work",
    "Communication"
];

$experience = [
    "Fresher",
    "Personal Resume Builder Project"
];

$certifications = [
    "Web Development Certification",
    "PHP & MySQL Training"
];

$hobbies = [
    "Learning New Technologies",
    "Gaming",
    "Reading"
];

$key_strengths = [
    "Self Motivated",
    "Quick Learner",
    "Positive Attitude"
];
?>

<!DOCTYPE html>
<html>
<head>
    <title>Instant Resume</title>
    <link rel="stylesheet" href="resume.css">
</head>
<body>

<div class="resume">

    <h1><?php echo $user["name"]; ?></h1>

    <div class="top-info">
        Email: <?php echo $user["email"]; ?><br>
        Phone: <?php echo $user["phone"]; ?><br>
        Age: <?php echo $user["age"]; ?> | Gender: <?php echo $user["gender"]; ?>
    </div>

    <hr>

    <h2>Career Objective</h2>
    <p><?php echo $objective; ?></p>

    <h2>Education</h2>
    <ul>
        <?php foreach ($education as $e) echo "<li>$e</li>"; ?>
    </ul>

    <h2>Technical Skills</h2>
    <ul>
        <?php foreach ($technical_skills as $ts) echo "<li>$ts</li>"; ?>
    </ul>

    <div class="two-column">
        <div>
            <h2>Skills</h2>
            <ul>
                <?php foreach ($skills as $s) echo "<li>$s</li>"; ?>
            </ul>
        </div>

        <div>
            <h2>Experience</h2>
            <ul>
                <?php foreach ($experience as $ex) echo "<li>$ex</li>"; ?>
            </ul>
        </div>
    </div>

    <h2>Certifications</h2>
    <ul>
        <?php foreach ($certifications as $c) echo "<li>$c</li>"; ?>
    </ul>

    <h2>Hobbies</h2>
    <ul>
        <?php foreach ($hobbies as $h) echo "<li>$h</li>"; ?>
    </ul>

    <h2>Key Strengths</h2>
    <ul>
        <?php foreach ($key_strengths as $k) echo "<li>$k</li>"; ?>
    </ul>

    <h2>Declaration</h2>
    <p class="declaration">
        I hereby declare that the above information is true and correct to the best of my knowledge.
    </p>

</div>

</body>
</html>
