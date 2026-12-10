<?php
// Portfolio project & message CRUD dashboard (PHP 8 + MySQLi).
// Author: Md Najmus Sakib Rahatul (ID: 1119003), Dept. of CSE, BAIUST

require_once 'db.php';

$search = isset($_GET['search']) ? trim((string)$_GET['search']) : '';
$projects = [];

if ($search !== '') {
    $like = '%' . $search . '%';
    $stmt = mysqli_prepare(
        $conn,
        "SELECT * FROM `projects` WHERE `title` LIKE ? OR `code` LIKE ? OR `category` LIKE ? ORDER BY `id` DESC"
    );
    if ($stmt) {
        mysqli_stmt_bind_param($stmt, 'sss', $like, $like, $like);
        mysqli_stmt_execute($stmt);
        $res = mysqli_stmt_get_result($stmt);
        if ($res) {
            while ($row = mysqli_fetch_assoc($res)) {
                $projects[] = $row;
            }
        }
        mysqli_stmt_close($stmt);
    }
} else {
    $res = mysqli_query($conn, "SELECT * FROM `projects` ORDER BY `id` DESC");
    if ($res) {
        while ($row = mysqli_fetch_assoc($res)) {
            $projects[] = $row;
        }
    }
}

$messages = [];
$msg_res = mysqli_query($conn, "SELECT * FROM `messages` ORDER BY `id` DESC");
if ($msg_res) {
    while ($row = mysqli_fetch_assoc($msg_res)) {
        $messages[] = $row;
    }
}

$token = csrf_token();
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>PHP + MySQLi CRUD Module | Md Najmus Sakib Rahatul (1119003)</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
    <style>
        body { font-family: 'Plus Jakarta Sans', sans-serif; }
        .mono { font-family: 'JetBrains Mono', monospace; }
    </style>
</head>
<body class="bg-[#07080C] text-[#F6F3ED] min-h-screen py-10 px-4 md:px-8">

    <div class="max-w-6xl mx-auto">
        <header class="border-b border-white/10 pb-6 mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
                <div class="flex items-center gap-3">
                    <span class="px-2.5 py-1 text-xs rounded-md bg-[#F06035]/15 text-[#F06035] border border-[#F06035]/35 mono font-semibold">CSE 323 / 324 MODULE</span>
                    <span class="text-xs text-slate-400">PHP 8 + MySQLi Procedural CRUD</span>
                </div>
                <h1 class="text-3xl font-bold text-white mt-2">Portfolio Project &amp; Message Manager</h1>
                <p class="text-slate-400 text-sm mt-1">Md Najmus Sakib Rahatul (ID: <code>1119003</code>) &middot; Dept. of CSE, BAIUST</p>
            </div>
            <div class="flex items-center gap-3">
                <a href="https://sakib-portfolio-green.vercel.app/" target="_blank" rel="noopener noreferrer" class="px-4 py-2 bg-[#11141C] hover:bg-slate-800 text-slate-200 text-sm font-medium rounded-lg transition border border-white/15">
                    Live Portfolio &nearr;
                </a>
                <a href="create.php" class="px-4 py-2 bg-[#CE4019] hover:bg-[#E04E24] text-white text-sm font-semibold rounded-lg transition">
                    + Add Project
                </a>
            </div>
        </header>

        <?php if (!empty($_GET['msg'])): ?>
            <div class="mb-6 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-sm flex items-center justify-between">
                <span><?php echo h($_GET['msg']); ?></span>
                <a href="index.php" class="text-emerald-300 hover:text-white font-bold ml-4" aria-label="Dismiss">&times;</a>
            </div>
        <?php endif; ?>

        <div class="mb-6 flex flex-col sm:flex-row gap-4 items-center justify-between bg-[#11141C] p-4 rounded-xl border border-white/10">
            <form action="index.php" method="GET" class="flex-1 w-full flex gap-2">
                <input type="text" name="search" value="<?php echo h($search); ?>" placeholder="Filter by code (A001), title, or category..." class="w-full px-4 py-2 bg-[#07080C] border border-white/15 rounded-lg text-sm text-slate-100 focus:outline-none focus:border-[#F06035]">
                <button type="submit" class="px-5 py-2 bg-slate-800 hover:bg-slate-700 text-white text-sm font-medium rounded-lg transition border border-white/15">Filter</button>
                <?php if ($search !== ''): ?>
                    <a href="index.php" class="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm rounded-lg border border-white/15 flex items-center">Reset</a>
                <?php endif; ?>
            </form>
            <div class="text-xs text-slate-400 mono">
                Projects: <strong class="text-[#F06035]"><?php echo count($projects); ?></strong>
            </div>
        </div>

        <section class="mb-12">
            <h2 class="text-xl font-bold text-white mb-4">Projects</h2>
            <div class="overflow-x-auto rounded-xl border border-white/10 bg-[#11141C]">
                <table class="w-full text-left text-sm text-slate-300">
                    <thead class="bg-[#0C0F16] text-xs uppercase text-slate-400 border-b border-white/10 mono">
                        <tr>
                            <th class="px-4 py-3.5">Code</th>
                            <th class="px-4 py-3.5">Title &amp; Summary</th>
                            <th class="px-4 py-3.5">Category</th>
                            <th class="px-4 py-3.5">Tech Stack</th>
                            <th class="px-4 py-3.5 text-center">Stars</th>
                            <th class="px-4 py-3.5 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-white/10">
                        <?php if (count($projects) > 0): ?>
                            <?php foreach ($projects as $proj): ?>
                                <tr class="hover:bg-white/[0.02] transition">
                                    <td class="px-4 py-4 font-mono font-semibold text-[#F06035]">
                                        <?php echo h($proj['code']); ?>
                                    </td>
                                    <td class="px-4 py-4 max-w-sm">
                                        <div class="font-bold text-slate-100 text-base"><?php echo h($proj['title']); ?></div>
                                        <div class="text-xs text-slate-400 mt-1"><?php echo h($proj['summary']); ?></div>
                                        <?php if (!empty($proj['github_url']) && is_safe_http_url($proj['github_url'])): ?>
                                            <a href="<?php echo h($proj['github_url']); ?>" target="_blank" rel="noopener noreferrer" class="inline-block mt-1 text-xs text-[#64B5F6] hover:underline">Repository &rarr;</a>
                                        <?php endif; ?>
                                    </td>
                                    <td class="px-4 py-4">
                                        <span class="px-2.5 py-1 text-xs font-medium rounded-full bg-white/5 text-slate-200 border border-white/15">
                                            <?php echo h($proj['category']); ?>
                                        </span>
                                    </td>
                                    <td class="px-4 py-4 text-xs font-mono text-slate-300 max-w-xs">
                                        <?php echo h($proj['tech_stack']); ?>
                                    </td>
                                    <td class="px-4 py-4 text-center font-mono text-amber-400 font-semibold">
                                        <?php echo (int)$proj['stars_count']; ?>
                                    </td>
                                    <td class="px-4 py-4 text-right whitespace-nowrap space-x-2">
                                        <a href="update.php?id=<?php echo (int)$proj['id']; ?>" class="px-3 py-1.5 bg-[#64B5F6]/15 hover:bg-[#64B5F6]/30 text-[#64B5F6] border border-[#64B5F6]/30 rounded-lg text-xs font-medium transition inline-block">
                                            Edit
                                        </a>
                                        <form action="delete.php" method="POST" class="inline js-confirm-form" data-confirm="Delete project <?php echo h($proj['code']); ?>?">
                                            <input type="hidden" name="csrf_token" value="<?php echo h($token); ?>">
                                            <input type="hidden" name="type" value="project">
                                            <input type="hidden" name="id" value="<?php echo (int)$proj['id']; ?>">
                                            <button type="submit" class="px-3 py-1.5 bg-rose-600/20 hover:bg-rose-600/35 text-rose-300 border border-rose-500/30 rounded-lg text-xs font-medium transition">
                                                Delete
                                            </button>
                                        </form>
                                    </td>
                                </tr>
                            <?php endforeach; ?>
                        <?php else: ?>
                            <tr>
                                <td colspan="6" class="px-4 py-8 text-center text-slate-500">
                                    No projects matched your filter.
                                </td>
                            </tr>
                        <?php endif; ?>
                    </tbody>
                </table>
            </div>
        </section>

        <section>
            <div class="flex items-center justify-between mb-4">
                <h2 class="text-xl font-bold text-white">Messages</h2>
                <span class="text-xs text-slate-400 mono">Total: <?php echo count($messages); ?></span>
            </div>
            <div class="overflow-x-auto rounded-xl border border-white/10 bg-[#11141C]">
                <table class="w-full text-left text-sm text-slate-300">
                    <thead class="bg-[#0C0F16] text-xs uppercase text-slate-400 border-b border-white/10 mono">
                        <tr>
                            <th class="px-4 py-3.5">Sender</th>
                            <th class="px-4 py-3.5">Email</th>
                            <th class="px-4 py-3.5">Subject</th>
                            <th class="px-4 py-3.5">Message</th>
                            <th class="px-4 py-3.5">Date</th>
                            <th class="px-4 py-3.5 text-right">Action</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-white/10">
                        <?php if (count($messages) > 0): ?>
                            <?php foreach ($messages as $msg): ?>
                                <tr class="hover:bg-white/[0.02] transition">
                                    <td class="px-4 py-4 font-semibold text-slate-200"><?php echo h($msg['sender_name']); ?></td>
                                    <td class="px-4 py-4 font-mono text-xs text-[#64B5F6]"><?php echo h($msg['sender_email']); ?></td>
                                    <td class="px-4 py-4 font-medium text-slate-200"><?php echo h($msg['subject']); ?></td>
                                    <td class="px-4 py-4 text-xs text-slate-400 max-w-sm"><?php echo h($msg['message']); ?></td>
                                    <td class="px-4 py-4 text-xs text-slate-500 font-mono"><?php echo h($msg['created_at']); ?></td>
                                    <td class="px-4 py-4 text-right">
                                        <form action="delete.php" method="POST" class="inline js-confirm-form" data-confirm="Delete message from <?php echo h($msg['sender_name']); ?>?">
                                            <input type="hidden" name="csrf_token" value="<?php echo h($token); ?>">
                                            <input type="hidden" name="type" value="message">
                                            <input type="hidden" name="id" value="<?php echo (int)$msg['id']; ?>">
                                            <button type="submit" class="text-xs text-rose-400 hover:text-rose-300">Delete</button>
                                        </form>
                                    </td>
                                </tr>
                            <?php endforeach; ?>
                        <?php else: ?>
                            <tr>
                                <td colspan="6" class="px-4 py-8 text-center text-slate-500">No contact messages stored yet.</td>
                            </tr>
                        <?php endif; ?>
                    </tbody>
                </table>
            </div>
        </section>

        <footer class="mt-12 pt-6 border-t border-white/10 text-center text-xs text-slate-500 mono">
            CSE 323 / 324 Companion Module &middot; Dept. of CSE, BAIUST, Cumilla
        </footer>
    </div>

    <script>
        document.querySelectorAll('.js-confirm-form').forEach(function (form) {
            form.addEventListener('submit', function (event) {
                var promptText = form.getAttribute('data-confirm') || 'Delete this record?';
                if (!window.confirm(promptText)) {
                    event.preventDefault();
                }
            });
        });
    </script>
</body>
</html>
