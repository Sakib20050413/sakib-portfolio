<?php
// Update an existing project record using a MySQLi prepared statement.
// Author: Md Najmus Sakib Rahatul (ID: 1119003), Dept. of CSE, BAIUST

require_once 'db.php';

$id = isset($_GET['id']) ? (int)$_GET['id'] : 0;
if ($id <= 0) {
    header('Location: index.php');
    exit;
}

$stmt = mysqli_prepare($conn, "SELECT * FROM `projects` WHERE `id` = ?");
mysqli_stmt_bind_param($stmt, 'i', $id);
mysqli_stmt_execute($stmt);
$res = mysqli_stmt_get_result($stmt);
$project = $res ? mysqli_fetch_assoc($res) : null;
mysqli_stmt_close($stmt);

if (!$project) {
    http_response_code(404);
    exit('Project not found.');
}

$error = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $code        = trim((string)($_POST['code'] ?? ''));
    $title       = trim((string)($_POST['title'] ?? ''));
    $category    = trim((string)($_POST['category'] ?? 'Full-Stack Web'));
    $tech_stack  = trim((string)($_POST['tech_stack'] ?? ''));
    $summary     = trim((string)($_POST['summary'] ?? ''));
    $stars_count = max(0, (int)($_POST['stars_count'] ?? 0));
    $github_url  = trim((string)($_POST['github_url'] ?? ''));

    if (!verify_csrf_token($_POST['csrf_token'] ?? null)) {
        $error = 'Invalid session token. Please reload the page and try again.';
    } elseif ($code === '' || $title === '' || $summary === '') {
        $error = 'Code, Title, and Summary are required fields.';
    } elseif (!is_safe_http_url($github_url)) {
        $error = 'Repository URL must begin with http:// or https://.';
    } else {
        $update_stmt = mysqli_prepare(
            $conn,
            "UPDATE `projects` SET `code`=?, `title`=?, `category`=?, `tech_stack`=?, `summary`=?, `stars_count`=?, `github_url`=? WHERE `id`=?"
        );
        if ($update_stmt) {
            mysqli_stmt_bind_param($update_stmt, 'sssssisi', $code, $title, $category, $tech_stack, $summary, $stars_count, $github_url, $id);
            if (mysqli_stmt_execute($update_stmt)) {
                mysqli_stmt_close($update_stmt);
                header('Location: index.php?msg=' . urlencode("Project [$code] updated."));
                exit;
            }
            $errno = mysqli_errno($conn);
            error_log('PHP CRUD update failed: ' . mysqli_error($conn));
            mysqli_stmt_close($update_stmt);
            $error = ($errno === 1062)
                ? 'Another project already uses that code.'
                : 'Could not update the record. Please try again.';
        } else {
            $error = 'Could not prepare the database query.';
        }
    }

    $project['code'] = $code;
    $project['title'] = $title;
    $project['category'] = $category;
    $project['tech_stack'] = $tech_stack;
    $project['summary'] = $summary;
    $project['stars_count'] = $stars_count;
    $project['github_url'] = $github_url;
}

$token = csrf_token();
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Edit Project | PHP CRUD Module</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
    <style>
        body { font-family: 'Plus Jakarta Sans', sans-serif; }
        .mono { font-family: 'JetBrains Mono', monospace; }
    </style>
</head>
<body class="bg-[#07080C] text-[#F6F3ED] min-h-screen py-10 px-4 md:px-8">
    <div class="max-w-2xl mx-auto">
        <div class="mb-6 flex items-center justify-between">
            <a href="index.php" class="text-sm text-[#64B5F6] hover:underline mono">&larr; Back to Projects</a>
            <span class="text-xs text-slate-500 mono">Prepared UPDATE</span>
        </div>

        <div class="bg-[#11141C] border border-white/10 rounded-2xl p-6 sm:p-8 shadow-xl">
            <h1 class="text-2xl font-bold text-white mb-2">Edit Project [<?php echo h($project['code']); ?>]</h1>
            <p class="text-slate-400 text-sm mb-6">Update fields in the <code>projects</code> table.</p>

            <?php if ($error !== ''): ?>
                <div class="mb-6 p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-sm">
                    <?php echo h($error); ?>
                </div>
            <?php endif; ?>

            <form action="update.php?id=<?php echo (int)$id; ?>" method="POST" class="space-y-4">
                <input type="hidden" name="csrf_token" value="<?php echo h($token); ?>">

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <label class="block text-xs font-semibold text-slate-300 mb-1 mono">PROJECT CODE *</label>
                        <input type="text" name="code" value="<?php echo h($project['code']); ?>" maxlength="20" required class="w-full px-4 py-2.5 bg-[#07080C] border border-white/15 rounded-lg text-sm text-white focus:outline-none focus:border-[#F06035] mono">
                    </div>
                    <div>
                        <label class="block text-xs font-semibold text-slate-300 mb-1">CATEGORY *</label>
                        <select name="category" class="w-full px-4 py-2.5 bg-[#07080C] border border-white/15 rounded-lg text-sm text-white focus:outline-none focus:border-[#F06035]">
                            <option value="Full-Stack Web" <?php echo ($project['category'] === 'Full-Stack Web') ? 'selected' : ''; ?>>Full-Stack Web</option>
                            <option value="IoT & TinyML" <?php echo ($project['category'] === 'IoT & TinyML') ? 'selected' : ''; ?>>IoT &amp; TinyML</option>
                            <option value="Desktop & Systems" <?php echo ($project['category'] === 'Desktop & Systems') ? 'selected' : ''; ?>>Desktop &amp; Systems</option>
                        </select>
                    </div>
                </div>

                <div>
                    <label class="block text-xs font-semibold text-slate-300 mb-1">PROJECT TITLE *</label>
                    <input type="text" name="title" value="<?php echo h($project['title']); ?>" maxlength="255" required class="w-full px-4 py-2.5 bg-[#07080C] border border-white/15 rounded-lg text-sm text-white focus:outline-none focus:border-[#F06035]">
                </div>

                <div>
                    <label class="block text-xs font-semibold text-slate-300 mb-1">TECH STACK (COMMA-SEPARATED)</label>
                    <input type="text" name="tech_stack" value="<?php echo h($project['tech_stack']); ?>" maxlength="350" class="w-full px-4 py-2.5 bg-[#07080C] border border-white/15 rounded-lg text-sm text-white focus:outline-none focus:border-[#F06035] mono">
                </div>

                <div>
                    <label class="block text-xs font-semibold text-slate-300 mb-1">SUMMARY *</label>
                    <textarea name="summary" rows="3" required class="w-full px-4 py-2.5 bg-[#07080C] border border-white/15 rounded-lg text-sm text-white focus:outline-none focus:border-[#F06035]"><?php echo h($project['summary']); ?></textarea>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <label class="block text-xs font-semibold text-slate-300 mb-1">GITHUB URL</label>
                        <input type="url" name="github_url" value="<?php echo h($project['github_url']); ?>" maxlength="255" class="w-full px-4 py-2.5 bg-[#07080C] border border-white/15 rounded-lg text-sm text-white focus:outline-none focus:border-[#F06035]">
                    </div>
                    <div>
                        <label class="block text-xs font-semibold text-slate-300 mb-1">STARS</label>
                        <input type="number" name="stars_count" value="<?php echo (int)$project['stars_count']; ?>" min="0" class="w-full px-4 py-2.5 bg-[#07080C] border border-white/15 rounded-lg text-sm text-white focus:outline-none focus:border-[#F06035] mono">
                    </div>
                </div>

                <div class="pt-4 flex items-center justify-end gap-3">
                    <a href="index.php" class="px-5 py-2.5 rounded-lg border border-white/15 text-slate-300 text-sm hover:bg-slate-800 transition">Cancel</a>
                    <button type="submit" class="px-6 py-2.5 rounded-lg bg-[#CE4019] hover:bg-[#E04E24] text-white font-semibold text-sm transition">Update Project</button>
                </div>
            </form>
        </div>
    </div>
</body>
</html>
