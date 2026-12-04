<?php
require __DIR__ . '/config.php';
header('Content-Type: application/json; charset=utf-8');

const ROLES = ['AI Engineer', 'Cybersecurity Analyst', 'Data Analyst', 'Cloud and DevOps'];

// Every CRUD module is described here. Table name = module key.
const MODS = [
    'courses' => ['fields' => [
        'title'    => ['t' => 'str',  'max' => 120, 'req' => true],
        'platform' => ['t' => 'str',  'max' => 60],
        'hours'    => ['t' => 'int',  'min' => 0, 'max' => 10000],
        'goal'     => ['t' => 'int',  'min' => 1, 'max' => 10000],
        'status'   => ['t' => 'enum', 'opts' => ['Planned', 'In progress', 'Completed']],
    ]],
    'skills' => ['fields' => [
        'name'     => ['t' => 'str',  'max' => 80, 'req' => true],
        'category' => ['t' => 'str',  'max' => 60],
        'level'    => ['t' => 'enum', 'opts' => ['Beginner', 'Intermediate', 'Advanced']],
    ]],
    'projects' => ['fields' => [
        'title'       => ['t' => 'str',  'max' => 120, 'req' => true],
        'stack'       => ['t' => 'str',  'max' => 160],
        'url'         => ['t' => 'str',  'max' => 255],
        'status'      => ['t' => 'enum', 'opts' => ['Idea', 'Building', 'Live']],
        'description' => ['t' => 'text', 'max' => 1000],
    ]],
    'applications' => ['fields' => [
        'company'    => ['t' => 'str',  'max' => 100, 'req' => true],
        'position'   => ['t' => 'str',  'max' => 100, 'req' => true],
        'status'     => ['t' => 'enum', 'opts' => ['Applied', 'Interview', 'Offer', 'Rejected']],
        'applied_on' => ['t' => 'date'],
        'notes'      => ['t' => 'text', 'max' => 1000],
    ]],
    'goals' => ['fields' => [
        'title'    => ['t' => 'str',  'max' => 160, 'req' => true],
        'due_date' => ['t' => 'date'],
        'done'     => ['t' => 'bool'],
    ]],
];

$a  = $_GET['action'] ?? '';
$in = json_decode(file_get_contents('php://input'), true);
if (!is_array($in)) $in = [];

function out($d, $c = 200) { http_response_code($c); echo json_encode($d); exit; }
function fail($m, $c = 400) { out(['error' => $m], $c); }
function uid() { if (empty($_SESSION['uid'])) fail('Please log in first.', 401); return (int)$_SESSION['uid']; }
function clean($v, $max) { return mb_substr(trim((string)$v), 0, $max); }
function getUser($pdo, $id) {
    $s = $pdo->prepare('SELECT name, email, role FROM users WHERE id = ?');
    $s->execute([$id]);
    return $s->fetch();
}
function one($pdo, $sql, $p) { $s = $pdo->prepare($sql); $s->execute($p); return $s->fetch(); }
function mod() {
    $m = $_GET['m'] ?? '';
    if (!isset(MODS[$m])) fail('Unknown module.', 404);
    return [$m, MODS[$m]];
}
// Validate input against the module definition and return a clean row.
function build($def, $in) {
    $row = [];
    foreach ($def['fields'] as $k => $f) {
        $v = $in[$k] ?? '';
        switch ($f['t']) {
            case 'str':
            case 'text':
                $v = mb_substr(trim((string)$v), 0, $f['max']); break;
            case 'int':
                $v = max($f['min'], min($f['max'], (int)$v)); break;
            case 'enum':
                if (!in_array($v, $f['opts'], true)) fail("Invalid value for $k."); break;
            case 'date':
                $v = trim((string)$v);
                if ($v === '') { $v = null; break; }
                $d = DateTime::createFromFormat('Y-m-d', $v);
                if (!$d || $d->format('Y-m-d') !== $v) fail("Invalid date for $k.");
                break;
            case 'bool':
                $v = empty($v) ? 0 : 1; break;
        }
        if (!empty($f['req']) && $v === '') fail('Please fill in: ' . ucfirst(str_replace('_', ' ', $k)) . '.');
        $row[$k] = $v;
    }
    return $row;
}
function castRow($def, $r) {
    unset($r['user_id'], $r['created_at']);
    $r['id'] = (int)$r['id'];
    foreach ($def['fields'] as $k => $f) if ($f['t'] === 'int' || $f['t'] === 'bool') $r[$k] = (int)$r[$k];
    return $r;
}

$writes = ['register', 'login', 'logout', 'create', 'update', 'delete', 'profile', 'password', 'delete_account'];
if (in_array($a, $writes, true) && $_SERVER['REQUEST_METHOD'] !== 'POST') fail('POST required.', 405);

switch ($a) {

// ---------- Auth ----------
case 'register':
    $n = clean($in['name'] ?? '', 80);
    $e = strtolower(clean($in['email'] ?? '', 190));
    $p = (string)($in['password'] ?? '');
    if ($n === '' || !filter_var($e, FILTER_VALIDATE_EMAIL) || strlen($p) < 6)
        fail('Enter your name, a valid email and a password of 6+ characters.');
    if (one($pdo, 'SELECT id FROM users WHERE email = ?', [$e])) fail('This email is already registered.', 409);
    $pdo->prepare('INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)')
        ->execute([$n, $e, password_hash($p, PASSWORD_DEFAULT)]);
    session_regenerate_id(true);
    $_SESSION['uid'] = (int)$pdo->lastInsertId();
    out(['ok' => true]);

case 'login':
    $e = strtolower(clean($in['email'] ?? '', 190));
    $u = one($pdo, 'SELECT id, password_hash FROM users WHERE email = ?', [$e]);
    if (!$u || !password_verify((string)($in['password'] ?? ''), $u['password_hash'])) fail('Wrong email or password.', 401);
    session_regenerate_id(true);
    $_SESSION['uid'] = (int)$u['id'];
    out(['ok' => true]);

case 'logout':
    $_SESSION = [];
    session_destroy();
    out(['ok' => true]);

case 'me':
    if (empty($_SESSION['uid'])) out(['user' => null]);
    $user = getUser($pdo, (int)$_SESSION['uid']);
    if (!$user) { session_destroy(); out(['user' => null]); }
    out(['user' => $user]);

// ---------- Profile ----------
case 'profile':
    $id = uid();
    $n = clean($in['name'] ?? '', 80);
    $e = strtolower(clean($in['email'] ?? '', 190));
    $r = $in['role'] ?? '';
    if ($n === '' || !filter_var($e, FILTER_VALIDATE_EMAIL) || !in_array($r, ROLES, true))
        fail('Enter a name, a valid email and a valid target role.');
    if (one($pdo, 'SELECT id FROM users WHERE email = ? AND id <> ?', [$e, $id])) fail('That email is used by another account.', 409);
    $pdo->prepare('UPDATE users SET name = ?, email = ?, role = ? WHERE id = ?')->execute([$n, $e, $r, $id]);
    out(['user' => getUser($pdo, $id)]);

case 'password':
    $id = uid();
    $u = one($pdo, 'SELECT password_hash FROM users WHERE id = ?', [$id]);
    if (!password_verify((string)($in['current'] ?? ''), $u['password_hash'])) fail('Current password is wrong.', 401);
    $new = (string)($in['new'] ?? '');
    if (strlen($new) < 6) fail('New password must be 6+ characters.');
    $pdo->prepare('UPDATE users SET password_hash = ? WHERE id = ?')->execute([password_hash($new, PASSWORD_DEFAULT), $id]);
    out(['ok' => true]);

case 'delete_account':
    $id = uid();
    $u = one($pdo, 'SELECT password_hash FROM users WHERE id = ?', [$id]);
    if (!password_verify((string)($in['password'] ?? ''), $u['password_hash'])) fail('Password is wrong.', 401);
    $pdo->prepare('DELETE FROM users WHERE id = ?')->execute([$id]);   // child rows are removed by ON DELETE CASCADE
    $_SESSION = [];
    session_destroy();
    out(['ok' => true]);

// ---------- Generic CRUD ----------
case 'list':
    $id = uid(); [$m, $def] = mod();
    $sql = "SELECT * FROM `$m` WHERE user_id = ?";
    $p = [$id];
    $q = clean($_GET['q'] ?? '', 60);
    if ($q !== '') {
        $like = [];
        foreach ($def['fields'] as $k => $f) {
            if (in_array($f['t'], ['str', 'text', 'enum'], true)) { $like[] = "`$k` LIKE ?"; $p[] = '%' . addcslashes($q, '%_\\') . '%'; }
        }
        $sql .= ' AND (' . implode(' OR ', $like) . ')';
    }
    $s = $pdo->prepare($sql . ' ORDER BY id DESC');
    $s->execute($p);
    out(['rows' => array_map(fn($r) => castRow($def, $r), $s->fetchAll())]);

case 'create':
    $id = uid(); [$m, $def] = mod();
    $row = build($def, $in);
    $cols = array_keys($row);
    $sql = "INSERT INTO `$m` (user_id, `" . implode('`, `', $cols) . '`) VALUES (?' . str_repeat(', ?', count($cols)) . ')';
    $pdo->prepare($sql)->execute(array_merge([$id], array_values($row)));
    $r = one($pdo, "SELECT * FROM `$m` WHERE id = ?", [(int)$pdo->lastInsertId()]);
    out(['row' => castRow($def, $r)]);

case 'update':
    $id = uid(); [$m, $def] = mod();
    $rid = (int)($_GET['id'] ?? 0);
    if (!one($pdo, "SELECT id FROM `$m` WHERE id = ? AND user_id = ?", [$rid, $id])) fail('Record not found.', 404);
    $row = build($def, $in);
    $set = implode(', ', array_map(fn($c) => "`$c` = ?", array_keys($row)));
    $pdo->prepare("UPDATE `$m` SET $set WHERE id = ? AND user_id = ?")->execute(array_merge(array_values($row), [$rid, $id]));
    $r = one($pdo, "SELECT * FROM `$m` WHERE id = ?", [$rid]);
    out(['row' => castRow($def, $r)]);

case 'delete':
    $id = uid(); [$m, $def] = mod();
    $rid = (int)($_GET['id'] ?? 0);
    $s = $pdo->prepare("DELETE FROM `$m` WHERE id = ? AND user_id = ?");
    $s->execute([$rid, $id]);
    if ($s->rowCount() === 0) fail('Record not found.', 404);
    out(['ok' => true]);

// ---------- Overview numbers ----------
case 'stats':
    $id = uid();
    $c = one($pdo, 'SELECT COUNT(*) n, COALESCE(SUM(hours),0) h FROM courses WHERE user_id = ?', [$id]);
    $g = one($pdo, 'SELECT COUNT(*) n, COALESCE(SUM(done),0) d FROM goals WHERE user_id = ?', [$id]);
    $pl = [];
    $s = $pdo->prepare('SELECT status, COUNT(*) n FROM applications WHERE user_id = ? GROUP BY status');
    $s->execute([$id]);
    foreach ($s->fetchAll() as $r) $pl[$r['status']] = (int)$r['n'];
    out([
        'courses' => (int)$c['n'], 'hours' => (int)$c['h'],
        'skills' => (int)one($pdo, 'SELECT COUNT(*) n FROM skills WHERE user_id = ?', [$id])['n'],
        'projects' => (int)one($pdo, 'SELECT COUNT(*) n FROM projects WHERE user_id = ?', [$id])['n'],
        'applications' => (int)one($pdo, 'SELECT COUNT(*) n FROM applications WHERE user_id = ?', [$id])['n'],
        'goals' => (int)$g['n'], 'goals_done' => (int)$g['d'], 'pipeline' => (object)$pl,
    ]);

default:
    fail('Unknown action.', 404);
}
