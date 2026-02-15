<?php
$server = "localhost";
$username = "root";
$password = "";
$database = "sample_database_1";

$conn = mySqli_connect($server, $username, $password, $database);

if (!$conn) {
    die(
        "Sorry Connection Establishing Process Interrupted" .
            mysqli_connect_error()
    );
    echo "<br/>";
} else {
    echo "Connection Stablish Successfully!😇";
    echo "<br/>\n";
    $main_table = "clgstud002";

    $sql = "CREATE TABLE $main_table(
    id int (3),
    name varchar (40),
    age int (3))";
    $result = mysqli_query($conn, $sql);

    if ($result) {
        echo "Table Created Successfully";
        echo "<br/>\n";
        echo "=================================";
        echo "<br/\n>";

        $ids = [1, 2, 3, 4, 5];
        $names = ["Sagar", "Priti", "Aahan", "Kanak","Sanju"];
        $ages = [26, 24, 22, 20, 18];

        for ($i = 0; $i < count($ids); $i++) {
            $id = $ids[$i];
            $name = $names[$i];
            $age = $ages[$i];
            $insert = "insert into $main_table values ($id, '$name', $age);";
            $insert_result = mysqli_query($conn, $insert);

            if ($insert_result) {
                echo $i + 1 . " row inserted successfully!😇<br/>\n";
            } else {
                echo "Problem occurred while inserting row " .
                    ($i + 1) .
                    " !😐<br/>\n";
            }
        }
    // $select = "select * from $main_table;";
    // $select_result = mysqli_query($conn, $select);
    } else {
        die(
            "Problem Occurred While Creating Table Because Of Error ~~> " .
                mysqli_error($conn)
        );
    }
    mysqli_close($conn);

    echo "<br/>";
}

?>