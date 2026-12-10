<?php
// Database connection and shared helpers for the CSE 323/324 PHP + MySQLi module.
// Author: Md Najmus Sakib Rahatul (ID: 1119003), Dept. of CSE, BAIUST

if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

function h($value): string {
    return htmlspecialchars((string)$value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

function csrf_token(): string {
    if (empty($_SESSION['csrf_token'])) {
        $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
    }
    return $_SESSION['csrf_token'];
}

function verify_csrf_token(?string $token): bool {
    if (empty($_SESSION['csrf_token']) || empty($token)) {
        return false;
    }
    return hash_equals($_SESSION['csrf_token'], $token);
}

function is_safe_http_url(string $url): bool {
    if ($url === '') {
        return true;
    }
    if (!filter_var($url, FILTER_VALIDATE_URL)) {
        return false;
    }
    $scheme = strtolower((string)parse_url($url, PHP_URL_SCHEME));
    return in_array($scheme, ['http', 'https'], true);
}

$host     = getenv('MYSQL_HOST') ?: 'localhost';
$username = getenv('MYSQL_USER') ?: 'root';
$password = getenv('MYSQL_PASSWORD') ?: '';
$database = getenv('MYSQL_DATABASE') ?: 'portfolio_db';

mysqli_report(MYSQLI_REPORT_OFF);
$conn = @mysqli_connect($host, $username, $password);

if (!$conn) {
    error_log('MySQL connection failed: ' . mysqli_connect_error());
    http_response_code(503);
    exit('<div style="font-family:sans-serif;padding:24px;color:#b91c1c;">
        <h3>Database Unavailable</h3>
        <p>Could not connect to the local MySQL service. Please verify that MySQL is running.</p>
    </div>');
}

mysqli_set_charset($conn, 'utf8mb4');

$db_safe = preg_replace('/[^a-zA-Z0-9_]/', '', $database) ?: 'portfolio_db';
mysqli_query(
    $conn,
    "CREATE DATABASE IF NOT EXISTS `{$db_safe}` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci"
);
mysqli_select_db($conn, $db_safe);

mysqli_query($conn, "CREATE TABLE IF NOT EXISTS `projects` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `code` VARCHAR(20) NOT NULL UNIQUE,
    `title` VARCHAR(255) NOT NULL,
    `category` VARCHAR(100) NOT NULL DEFAULT 'Full-Stack Web',
    `tech_stack` VARCHAR(350) NOT NULL,
    `summary` TEXT NOT NULL,
    `stars_count` INT DEFAULT 0,
    `github_url` VARCHAR(255) DEFAULT '',
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4");

mysqli_query($conn, "CREATE TABLE IF NOT EXISTS `messages` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `sender_name` VARCHAR(150) NOT NULL,
    `sender_email` VARCHAR(150) NOT NULL,
    `subject` VARCHAR(255) NOT NULL,
    `message` TEXT NOT NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4");

$count_res = mysqli_query($conn, "SELECT COUNT(*) AS total FROM `projects`");
$row = $count_res ? mysqli_fetch_assoc($count_res) : null;
if ($row && (int)$row['total'] === 0) {
    $seed_sql = "INSERT INTO `projects` (`code`, `title`, `category`, `tech_stack`, `summary`, `stars_count`, `github_url`) VALUES
    ('A001', 'BAIUST Campus Lost & Found System', 'Full-Stack Web', 'Django 5, Python, Bootstrap 5, PostgreSQL', 'Centralized lost and found recovery portal across 14 BAIUST campus zones with weighted matching.', 44, 'https://github.com/Sakib20050413/baiust-campus-lost-and-found'),
    ('A002', 'StormNet-Nano Lightning Early Warning Box', 'IoT & TinyML', 'ESP32-S3, AS3935 RF, BMP280, SIM800L GSM', 'Off-grid lightning telemetry station with GSM alerts and Bangla voice warnings.', 41, 'https://github.com/Sakib20050413/IoT-Rural-Lightning-Early-Warning-System'),
    ('A003', 'Bio-Acoustic Mosquito Vector Trap', 'IoT & TinyML', 'ESP32-S3, INMP441, 512-pt FFT, PWM Fan', 'Target-selective trap classifying female mosquito wingbeats via real-time I2S FFT.', 52, 'https://github.com/Sakib20050413/Bio-Acoustic-Mosquito-AI-Trap')";
    mysqli_query($conn, $seed_sql);
}
