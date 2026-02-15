<?php
session_start();
require 'db_connect.php';
if (!isset($_SESSION["email"])) { header("Location: login.php"); exit(); }

$email = $_SESSION["email"];

// Fetch user data safely
$res = mysqli_query($conn, "SELECT * FROM tests01 WHERE email='$email'");
$user = mysqli_fetch_assoc($res);

// If user exists but columns are null, initialize them as empty strings to prevent warnings
if (!$user) {
    die("User not found. Please log in again.");
}

if (isset($_POST['update_resume'])) {
    $img_name = $user['profile_img'] ?? 'default.png';
    if (!empty($_FILES['profile_img']['name'])) {
        $img_name = time() . "_" . $_FILES['profile_img']['name'];
        if(!is_dir('uploads')) mkdir('uploads');
        move_uploaded_file($_FILES['profile_img']['tmp_name'], "uploads/" . $img_name);
    }

    $fields = ['designation', 'location', 'linkedin', 'website', 'summary', 'objective', 'education', 'skills', 'experience', 'certifications', 'hobbies', 'projects', 'achievements', 'training_courses', 'awards', 'template_style'];
    $update_parts = [];
    foreach ($fields as $field) {
        $val = mysqli_real_escape_string($conn, $_POST[$field] ?? '');
        $update_parts[] = "$field = '$val'";
    }
    $update_parts[] = "profile_img = '$img_name'";

    $sql = "UPDATE tests01 SET " . implode(', ', $update_parts) . " WHERE email = '$email'";
    mysqli_query($conn, $sql);
    header("Location: view_resume.php");
}
?>
<!DOCTYPE html>
<html>
<head>
    <title>Professional Resume Editor</title>
    <link rel="stylesheet" href="home.css">
    <style>
        .container-main { width: 90%; max-width: 1100px; margin: 80px auto; background: #fff; padding: 40px; border-radius: 15px; box-shadow: 0 10px 40px rgba(0,0,0,0.1); font-family: 'Segoe UI', sans-serif; }
        .grid { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 20px; }
        .full { grid-column: span 3; }
        .section-h { background: #563c5f; color: white; padding: 12px; margin: 25px 0 15px; border-radius: 5px; font-weight: bold; font-size: 18px; }
        input, textarea, select { width: 100%; padding: 12px; margin-top: 5px; border: 1px solid #ccc; border-radius: 6px; font-size: 14px; }
        textarea { height: 100px; resize: vertical; }
        label { font-weight: 600; color: #444; }
        .btn-submit { background: #16a34a; color: white; padding: 18px; width: 100%; border: none; border-radius: 8px; font-size: 18px; cursor: pointer; margin-top: 20px; font-weight: bold; transition: 0.3s; }
        .btn-submit:hover { background: #128c3e; }
        .preview-img { width: 60px; height: 60px; border-radius: 50%; object-fit: cover; border: 2px solid #563c5f; margin-top: 5px; }
    </style>
</head>
<body style="background:#f0f2f5;">
    <div class="navbar">
        <div class="logo">📄 PRO Resume Maker</div>
        <div class="nav-links"><a href="dashboard.php">Dashboard</a></div>
    </div>

    <div class="container-main">
        <h1 style="color:#333; margin-bottom:10px;">Professional Detail Portal</h1>
        <form method="POST" enctype="multipart/form-data">

            <div class="section-h">1. Profile Picture & Template Design</div>
            <div class="grid">
                <div>
                    <label>Profile Image</label>
                    <input type="file" name="profile_img">
                    <?php if(!empty($user['profile_img'])): ?>
                        <img src="uploads/<?php echo $user['profile_img']; ?>" class="preview-img">
                    <?php endif; ?>
                </div>
                <div>
                    <label>Select Template</label>
                    <select name="template_style">
                        <option value="temp_andrew" <?php echo ($user['template_style'] ?? '') == 'temp_andrew' ? 'selected' : ''; ?>>1. Andrew Green (Teal Sidebar)</option>
                        <option value="temp_modern" <?php echo ($user['template_style'] ?? '') == 'temp_modern' ? 'selected' : ''; ?>>2. Modern Sidebar (Minimal)</option>
                        <option value="temp_ats" <?php echo ($user['template_style'] ?? '') == 'temp_ats' ? 'selected' : ''; ?>>3. ATS Compliant (B&W)</option>
                        <option value="temp_creative" <?php echo ($user['template_style'] ?? '') == 'temp_creative' ? 'selected' : ''; ?>>4. Creative Vibrant</option>
                        <option value="temp_dark" <?php echo ($user['template_style'] ?? '') == 'temp_dark' ? 'selected' : ''; ?>>5. Tech Dark Mode</option>
                        <?php for($i=6; $i<=20; $i++) {
                            $val = "temp_$i";
                            $sel = ($user['template_style'] ?? '') == $val ? 'selected' : '';
                            echo "<option value='$val' $sel>Template Style $i</option>";
                        } ?>
                    </select>
                </div>
                <div>
                    <label>Job Designation</label>
                    <input type="text" name="designation" value="<?php echo htmlspecialchars($user['designation'] ?? ''); ?>" placeholder="Software Engineer">
                </div>
            </div>

            <div class="section-h">2. Personal & Social Links</div>
            <div class="grid">
                <div><label>Current Location</label><input type="text" name="location" value="<?php echo htmlspecialchars($user['location'] ?? ''); ?>"></div>
                <div><label>LinkedIn URL</label><input type="text" name="linkedin" value="<?php echo htmlspecialchars($user['linkedin'] ?? ''); ?>"></div>
                <div><label>Website/Portfolio</label><input type="text" name="website" value="<?php echo htmlspecialchars($user['website'] ?? ''); ?>"></div>
            </div>

            <div class="section-h">3. Experience & Summary</div>
            <div class="full">
                <label>Professional Summary</label>
                <textarea name="summary"><?php echo htmlspecialchars($user['summary'] ?? ''); ?></textarea>

                <label>Work Experience</label>
                <textarea name="experience"><?php echo htmlspecialchars($user['experience'] ?? ''); ?></textarea>

                <label>Education</label>
                <textarea name="education"><?php echo htmlspecialchars($user['education'] ?? ''); ?></textarea>
            </div>

            <div class="section-h">4. Skills, Projects & Achievements</div>
            <div class="grid">
                <div><label>Technical Skills</label><textarea name="skills"><?php echo htmlspecialchars($user['skills'] ?? ''); ?></textarea></div>
                <div><label>Projects</label><textarea name="projects"><?php echo htmlspecialchars($user['projects'] ?? ''); ?></textarea></div>
                <div><label>Achievements</label><textarea name="achievements"><?php echo htmlspecialchars($user['achievements'] ?? ''); ?></textarea></div>
            </div>

            <div class="section-h">5. Others</div>
            <div class="grid">
                <div><label>Training/Courses</label><textarea name="training_courses"><?php echo htmlspecialchars($user['training_courses'] ?? ''); ?></textarea></div>
                <div><label>Certifications</label><textarea name="certifications"><?php echo htmlspecialchars($user['certifications'] ?? ''); ?></textarea></div>
                <div><label>Awards</label><textarea name="awards"><?php echo htmlspecialchars($user['awards'] ?? ''); ?></textarea></div>
            </div>

            <button type="submit" name="update_resume" class="btn-submit">💾 SAVE ALL & GENERATE RESUME</button>
        </form>
    </div>
</body>
</html>