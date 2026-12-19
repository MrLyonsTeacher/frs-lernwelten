<?php
/* FRS Lernwelten – Speicher-Schnittstelle für die Lernpfade (wird von lernwelt/sync.js aufgerufen).
   GET  api.php?c=5B-07-K3QX&w=pf5e1   → gespeicherter Stand
   POST {c, w, state, sum, reset, t0}  → Stand speichern
   Gespeichert wird pro Code und Lernpfad eine JSON-Datei. Keine Namen, keine IP-Adressen. */
require __DIR__ . '/lib.php';
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('Access-Control-Allow-Origin: ' . $CFG['allowed_origin']);
header('Vary: Origin');
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { header('Access-Control-Allow-Methods: GET, POST'); header('Access-Control-Allow-Headers: Content-Type'); exit; }
function out(array $a, int $code = 200): void { http_response_code($code); echo json_encode($a, JSON_UNESCAPED_UNICODE); exit; }

if (!is_dir(DATA)) @mkdir(DATA, 0700, true);

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
  $c = strtoupper(trim($_GET['c'] ?? '')); $w = trim($_GET['w'] ?? '');
  if (!valid_code($c)) out(['ok' => false, 'err' => 'bad code'], 403);
  if (!valid_world($w)) out(['ok' => false, 'err' => 'bad world'], 400);
  $f = code_dir($c) . "/$w.json";
  if (!is_file($f)) out(['ok' => true, 'state' => null]);
  $d = json_decode(file_get_contents($f), true) ?: [];
  out(['ok' => true, 'state' => $d['state'] ?? null, 'sum' => $d['sum'] ?? null, 't0' => $d['t0'] ?? 0, 'ts' => $d['ts'] ?? 0]);
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
  $raw = file_get_contents('php://input', false, null, 0, 200001);
  if (strlen($raw) > 200000) out(['ok' => false, 'err' => 'too big'], 413);
  $in = json_decode($raw, true);
  if (!is_array($in)) out(['ok' => false, 'err' => 'bad json'], 400);
  $c = strtoupper(trim((string) ($in['c'] ?? ''))); $w = trim((string) ($in['w'] ?? ''));
  if (!valid_code($c)) out(['ok' => false, 'err' => 'bad code'], 403);
  if (!valid_world($w)) out(['ok' => false, 'err' => 'bad world'], 400);
  $sum = is_array($in['sum'] ?? null) ? array_map('intval', array_intersect_key($in['sum'], array_flip(['done', 'total', 'pts', 'max']))) : [];
  $dir = code_dir($c); if (!is_dir($dir)) @mkdir($dir, 0700, true);
  $f = "$dir/$w.json";
  // Schutz: Ein kleinerer Stand überschreibt nur bei bewusstem Neustart („Start again from zero“).
  if (is_file($f) && empty($in['reset'])) {
    $old = json_decode(file_get_contents($f), true) ?: [];
    if (($old['sum']['done'] ?? 0) > ($sum['done'] ?? 0)) out(['ok' => true, 'kept' => true]);
  }
  $rec = ['state' => $in['state'] ?? null, 'sum' => $sum, 't0' => (int) ($in['t0'] ?? 0), 'ts' => time()];
  $tmp = "$f.tmp" . bin2hex(random_bytes(4));
  file_put_contents($tmp, json_encode($rec, JSON_UNESCAPED_UNICODE), LOCK_EX); rename($tmp, $f);
  cleanup();
  out(['ok' => true]);
}
out(['ok' => false, 'err' => 'method'], 405);
