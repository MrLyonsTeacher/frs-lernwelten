<?php
/* Gemeinsame Funktionen für api.php und admin.php */
$CFG = @include __DIR__ . '/config.php';
if (!is_array($CFG) || strlen($CFG['secret'] ?? '') < 32 || strpos($CFG['secret'], 'HIER-') === 0) {
  http_response_code(500); header('Content-Type: application/json'); echo '{"ok":false,"err":"config missing"}'; exit;
}
const DATA = __DIR__ . '/data';
const ALPHA = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';   // ohne 0/O, 1/I – gut lesbar

/* Prüfzeichen eines Codes: 4 Zeichen aus HMAC(secret, "5B-07") */
function check4(string $cls, string $nr): string {
  global $CFG; $h = hash_hmac('sha256', "$cls-$nr", $CFG['secret'], true); $out = '';
  for ($i = 0; $i < 4; $i++) $out .= ALPHA[ord($h[$i]) % 32];
  return $out;
}
function make_code(string $cls, int $nr): string { $n = sprintf('%02d', $nr); return "$cls-$n-" . check4($cls, $n); }
function valid_code(string $c): bool {
  if (!preg_match('/^(\d{1,2}[A-Z])-(\d{2})-([A-Z2-9]{4})$/', $c, $m)) return false;
  return hash_equals(check4($m[1], $m[2]), $m[3]);
}
/* Auf dem Server liegt nur ein Hash des Codes als Ordnername – der Code selbst wird nicht gespeichert. */
function code_dir(string $c): string { global $CFG; return DATA . '/' . substr(hash_hmac('sha256', 'dir:' . $c, $CFG['secret']), 0, 32); }
function valid_world(string $w): bool { return (bool) preg_match('/^[a-z0-9]{2,16}$/', $w); }

function cleanup(): void {   // höchstens einmal am Tag: alte Stände löschen
  global $CFG; $flag = DATA . '/.cleanup'; if (is_file($flag) && filemtime($flag) > time() - 86400) return; @touch($flag);
  $limit = time() - 86400 * max(7, (int) ($CFG['delete_after_days'] ?? 120));
  foreach (glob(DATA . '/*', GLOB_ONLYDIR) ?: [] as $d) {
    foreach (glob("$d/*.json") ?: [] as $f) if (filemtime($f) < $limit) @unlink($f);
    @rmdir($d);   // klappt nur, wenn leer
  }
}
