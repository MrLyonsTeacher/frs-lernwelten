<?php
/* FRS Lernwelten – Lehrkraft-Seite: Codelisten drucken und Fortschritt der Lernpfade ansehen.
   admin.php?hash=1 → Passwort-Hash für config.php erzeugen (nur solange admin_hash leer ist). */
require __DIR__ . '/lib.php';
session_start();
header('Content-Type: text/html; charset=utf-8');
header('X-Robots-Tag: noindex');
$h = fn($s) => htmlspecialchars((string) $s, ENT_QUOTES, 'UTF-8');
$page = function ($title, $body) use ($h) { echo "<!DOCTYPE html><html lang='de'><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'><meta name='robots' content='noindex'><title>{$h($title)}</title>
<style>body{font-family:system-ui,sans-serif;max-width:1100px;margin:2rem auto;padding:0 1rem;color:#16233F}table{border-collapse:collapse;margin:1rem 0}td,th{border:1px solid #bbb;padding:.35rem .6rem;text-align:left}
th{background:#eef}.ok{background:#d8f5d8}.part{background:#fff4cc}.no{color:#999}nav a{margin-right:1rem}.code{font:600 1.15rem ui-monospace,monospace;letter-spacing:.06em}
.cards{display:grid;grid-template-columns:repeat(3,1fr);gap:0}.card{border:1px dashed #999;padding:.8rem;height:4.2cm;box-sizing:border-box}
.card b{display:block;font-size:.8rem;color:#555}.card .code{font-size:1.6rem;margin:.4rem 0}.card small{color:#555}@media print{nav,form,.noprint{display:none}body{margin:0}}</style></head><body>$body</body></html>"; };

// Hash erzeugen (Ersteinrichtung)
if (isset($_GET['hash']) && empty($CFG['admin_hash'])) {
  $out = isset($_POST['pw']) && strlen($_POST['pw']) >= 10 ? "<p>In config.php bei <b>admin_hash</b> eintragen:</p><p class='code'>{$h(password_hash($_POST['pw'], PASSWORD_DEFAULT))}</p>" : '';
  $page('Passwort-Hash', "<h1>Passwort für admin.php festlegen</h1><form method='post'><input type='password' name='pw' minlength='10' required placeholder='mind. 10 Zeichen'> <button>Hash erzeugen</button></form>$out"); exit;
}
// Anmelden
if (isset($_POST['login'])) { if (!empty($CFG['admin_hash']) && password_verify($_POST['login'], $CFG['admin_hash'])) { session_regenerate_id(true); $_SESSION['frs_admin'] = 1; } else sleep(2); }
if (isset($_GET['logout'])) { $_SESSION = []; session_destroy(); header('Location: admin.php'); exit; }
if (empty($_SESSION['frs_admin'])) { $page('Anmelden', "<h1>FRS Lernpfade – Lehrkraft</h1><form method='post'><input type='password' name='login' autofocus required> <button>Anmelden</button></form>"); exit; }

$classes = $CFG['classes'] ?? [];
$cls = strtoupper($_GET['k'] ?? array_key_first($classes) ?? '');
$nav = "<nav>" . implode('', array_map(fn($k) => "<a href='?k=$k'>Fortschritt $k</a><a href='?k=$k&karten=1'>Codekarten $k</a>", array_keys($classes))) . "<a href='?logout=1'>Abmelden</a></nav>";
if (!isset($classes[$cls])) { $page('Lernpfade', "$nav<p>Keine Klasse gewählt.</p>"); exit; }
$n = (int) $classes[$cls];

// Codekarten zum Ausschneiden (Namen schreibt die Lehrkraft nur auf ihre eigene Liste)
if (isset($_GET['karten'])) {
  $cards = '';
  for ($i = 1; $i <= $n; $i++) $cards .= "<div class='card'><b>FRS Lernwelten · Klasse $cls · Nr. $i</b><div class='code'>{$h(make_code($cls, $i))}</div><small>Diesen Code im Lernpfad oben eintippen. Gut aufheben und nicht weitergeben!<br>Type this code at the top of the lesson path.</small></div>";
  $page("Codekarten $cls", "$nav<h1 class='noprint'>Codekarten $cls</h1><p class='noprint'>Drucken, ausschneiden, jedem Kind eine Karte geben. Die Zuordnung Nr. ↔ Name nur auf deiner eigenen Liste notieren – nicht hier.</p><div class='cards'>$cards</div>");
  exit;
}

// Fortschritt: Zeilen = Codes, Spalten = Lernpfade
$rows = []; $worlds = [];
for ($i = 1; $i <= $n; $i++) {
  $c = make_code($cls, $i); $r = [];
  foreach (glob(code_dir($c) . '/*.json') ?: [] as $f) { $d = json_decode(file_get_contents($f), true) ?: []; $w = basename($f, '.json'); $worlds[$w] = 1; $r[$w] = $d; }
  $rows[$i] = [$c, $r];
}
ksort($worlds); $ws = array_keys($worlds);
$t = "<table><tr><th>Nr.</th><th>Code</th>" . implode('', array_map(fn($w) => "<th>{$h($w)}</th>", $ws)) . "</tr>";
foreach ($rows as $i => [$c, $r]) {
  $t .= "<tr><td>$i</td><td class='code'>{$h($c)}</td>";
  foreach ($ws as $w) {
    if (!isset($r[$w])) { $t .= "<td class='no'>–</td>"; continue; }
    $s = $r[$w]['sum'] ?? []; $done = (int) ($s['done'] ?? 0); $tot = max(1, (int) ($s['total'] ?? 1));
    $cl = $done >= $tot ? 'ok' : 'part';
    $t .= "<td class='$cl'>$done/$tot Schritte<br><small>{$h($s['pts'] ?? 0)}/{$h($s['max'] ?? 0)} Flaggen · " . date('d.m. H:i', (int) ($r[$w]['ts'] ?? 0)) . "</small></td>";
  }
  $t .= "</tr>";
}
$t .= "</table>";
$page("Fortschritt $cls", "$nav<h1>Fortschritt Lernpfade · $cls</h1><p>Grün = Lernpfad fertig, gelb = angefangen, – = noch nichts gespeichert. Spalten: pf5e1 = Kl. 5 Woche 1 usw.</p>$t");
