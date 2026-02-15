<?php
session_start();
require 'db_connect.php';
if (!isset($_SESSION["email"])) { header("Location: login.php"); exit(); }

$email = $_SESSION["email"];
$user = mysqli_fetch_assoc(mysqli_query($conn, "SELECT * FROM tests01 WHERE email='$email'"));

function clean($t) {
    return nl2br(htmlspecialchars($t ?? ''));
}
?>
<!DOCTYPE html>
<html>
<head>
    <title><?php echo htmlspecialchars($user['name'] ?? 'Resume'); ?></title>
    <link rel="stylesheet" href="final_templates.css">
    <style>
        @media print { .no-print { display: none; } body { background: white; padding:0; } }
        .no-print { text-align: center; padding: 15px; background: #333; position: sticky; top:0; z-index:999; }
        .no-print a, .no-print button { padding: 10px 20px; color: white; background: #16a34a; text-decoration: none; border: none; cursor: pointer; border-radius: 5px; margin: 0 10px; font-weight: bold; }
    </style>
</head>
<body class="<?php echo $user['template_style'] ?? 'temp_andrew'; ?>">

    <div class="no-print">
        <button onclick="window.print()">Download / Print PDF</button>
        <a href="edit_resume.php">Edit Details</a>
        <a href="dashboard.php" style="background:#444">Back to Dashboard</a>
    </div>

    <div class="resume-a4">
        <?php if(($user['template_style'] ?? 'temp_andrew') == 'temp_andrew'): ?>
        <div class="andrew-layout">
            <div class="left-col">
                <header>
                    <div class="header-text">
                        <h1><?php echo strtoupper($user['name'] ?? ''); ?></h1>
                        <h2 class="title"><?php echo htmlspecialchars($user['designation'] ?? ''); ?></h2>
                        <div class="contact-strip">
                            <span>📞 <?php echo htmlspecialchars($user['phone'] ?? ''); ?></span> |
                            <span>📧 <?php echo htmlspecialchars($user['email'] ?? ''); ?></span><br>
                            <span>📍 <?php echo htmlspecialchars($user['location'] ?? ''); ?></span> |
                            <span>🔗 <?php echo htmlspecialchars($user['linkedin'] ?? ''); ?></span>
                        </div>
                    </div>
                    <?php if(!empty($user['profile_img']) && file_exists("uploads/".$user['profile_img'])): ?>
                        <img src="uploads/<?php echo $user['profile_img']; ?>" class="profile-pic">
                    <?php endif; ?>
                </header>

                <div class="section">
                    <h3 class="heading">SUMMARY</h3>
                    <p><?php echo clean($user['summary']); ?></p>
                </div>
                <div class="section">
                    <h3 class="heading">EXPERIENCE</h3>
                    <p><?php echo clean($user['experience']); ?></p>
                </div>
                <div class="section">
                    <h3 class="heading">EDUCATION</h3>
                    <p><?php echo clean($user['education']); ?></p>
                </div>
            </div>

            <div class="sidebar">
                <div class="side-sec">
                    <h3>PROJECTS</h3>
                    <p><?php echo clean($user['projects']); ?></p>
                </div>
                <div class="side-sec">
                    <h3>KEY ACHIEVEMENTS</h3>
                    <p><?php echo clean($user['achievements']); ?></p>
                </div>
                <div class="side-sec">
                    <h3>SKILLS</h3>
                    <p><?php echo clean($user['skills']); ?></p>
                </div>
                <div class="side-sec">
                    <h3>AWARDS</h3>
                    <p><?php echo clean($user['awards']); ?></p>
                </div>
            </div>
        </div>

        <?php else: ?>
        <div class="generic-layout" style="padding:50px;">
            <center>
                <?php if(!empty($user['profile_img'])): ?>
                    <img src="uploads/<?php echo $user['profile_img']; ?>" style="width:120px; height:120px; border-radius:50%; object-fit:cover;">
                <?php endif; ?>
                <h1><?php echo $user['name'] ?? ''; ?></h1>
                <p><?php echo $user['email'] ?? ''; ?> | <?php echo $user['phone'] ?? ''; ?></p>
            </center>
            <hr>
            <h3>Summary</h3><p><?php echo clean($user['summary']); ?></p>
            <h3>Experience</h3><p><?php echo clean($user['experience']); ?></p>
            <h3>Education</h3><p><?php echo clean($user['education']); ?></p>
        </div>
        <?php endif; ?>
    </div>
</body>
</html>