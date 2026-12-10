<?php
// Delete a project or message record via POST + CSRF validation.
// Author: Md Najmus Sakib Rahatul (ID: 1119003), Dept. of CSE, BAIUST

require_once 'db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    header('Allow: POST');
    exit('Method not allowed.');
}

if (!verify_csrf_token($_POST['csrf_token'] ?? null)) {
    http_response_code(403);
    exit('Invalid session token.');
}

$id   = isset($_POST['id']) ? (int)$_POST['id'] : 0;
$type = isset($_POST['type']) ? trim((string)$_POST['type']) : 'project';

if ($id > 0) {
    if ($type === 'message') {
        $stmt = mysqli_prepare($conn, "DELETE FROM `messages` WHERE `id` = ?");
        mysqli_stmt_bind_param($stmt, 'i', $id);
        mysqli_stmt_execute($stmt);
        mysqli_stmt_close($stmt);
        header('Location: index.php?msg=' . urlencode('Message deleted.'));
        exit;
    }

    $stmt = mysqli_prepare($conn, "DELETE FROM `projects` WHERE `id` = ?");
    mysqli_stmt_bind_param($stmt, 'i', $id);
    mysqli_stmt_execute($stmt);
    mysqli_stmt_close($stmt);
    header('Location: index.php?msg=' . urlencode("Project #{$id} deleted."));
    exit;
}

header('Location: index.php');
exit;
