<?php
$server = "localhost";
$username = "root";
$password = "";

$conn = mySqli_connect($server, $username, $password);

if (!$conn) {
    die(
        "Sorry Connection Establishing Process Interrupted" .
            mysqli_connect_error()
    );
    echo "<br/>";
} else {
    echo "Connection Stablish Successfully!😇";
    echo "<br/>";

    $sql = "CREATE DATABASE sample_database_1";
    $result = mysqli_query($conn, $sql);

    if ($result) {
        echo "Database Created Successfully";
        echo "<br/>";
        echo "=================================";
        echo "<br/>";
        echo "Username ==> $username";
        echo "<br/>";
        echo "Encrypted Password";
        echo "<br/>";
        echo "Password ==> *** *** ***";
        echo "<br/>";
    } else {
        die(
            "Proble Occured While Creating Database Because Of Error ~~> " .
                mysqli_error($conn)
        );
    }
    mysqli_close($conn);

    echo "<br/>";
}

?>
