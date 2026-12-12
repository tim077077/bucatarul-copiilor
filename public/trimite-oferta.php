<?php
// Offer form handler for cPanel hosting. Sends the request to Marius's inbox on the same server
// and keeps a copy outside the web root, so no request is lost if an email goes astray.
// Answers JSON: {"success":true} or {"success":false,"message":"..."}.

const TO        = 'marius@bucatarulcopiilor.ro';
const FROM      = 'no-reply@bucatarulcopiilor.ro';
const SITE      = 'bucatarulcopiilor.ro';
const MAX_PER_H = 5;                                   // requests per IP per hour
const LOG_FILE  = __DIR__ . '/../oferte-site.log';     // outside public_html

date_default_timezone_set('Europe/Bucharest');
header('Content-Type: application/json; charset=utf-8');
header('X-Robots-Tag: noindex');

function answer(bool $ok, string $msg = '', int $code = 200): void {
  http_response_code($code);
  echo json_encode(['success' => $ok, 'message' => $msg], JSON_UNESCAPED_UNICODE);
  exit;
}
function field(string $k, int $max = 300): string {
  $v = trim((string)($_POST[$k] ?? ''));
  $v = str_replace(["\r\n", "\r"], "\n", $v);
  return mb_substr($v, 0, $max);
}
function one_line(string $v): string { return trim(preg_replace('/[\r\n\t]+/', ' ', $v)); }

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') answer(false, 'Metodă nepermisă.', 405);

// Bots: hidden checkbox ticked, no JS timer, or filled in faster than a person can
if (!empty($_POST['botcheck'])) answer(true);                       // pretend success
$elapsed = (int)($_POST['elapsed'] ?? 0);
if ($elapsed < 3000) answer(false, 'Vă rugăm încercați din nou.', 400);

// Rate limit per IP
$ip = $_SERVER['REMOTE_ADDR'] ?? '0';
$rl = sys_get_temp_dir() . '/bc-form-' . hash('sha256', $ip . SITE);
$hits = array_filter(is_file($rl) ? (array)json_decode((string)file_get_contents($rl), true) : [], fn($t) => $t > time() - 3600);
if (count($hits) >= MAX_PER_H) answer(false, 'Prea multe cereri. Sunați-ne la 0743 064 433.', 429);
$hits[] = time();
@file_put_contents($rl, json_encode(array_values($hits)), LOCK_EX);

// Fields
$kinds = [
  'copii'  => 'catering grădiniță / școală',
  'birou'  => 'meniul zilei (birou)',
  'privat' => 'eveniment privat / corporate',
  'sport'  => 'eveniment sportiv',
  'comanda' => 'COMANDĂ online',
  'craciun' => 'COMANDĂ online',
];
$labels = [
  'nume' => 'Nume', 'institutia' => 'Instituția', 'tip' => 'Tip unitate', 'nr_copii' => 'Număr copii', 'meniu' => 'Meniu dorit',
  'firma' => 'Compania', 'nr_portii' => 'Porții pe zi', 'varianta' => 'Variantă',
  'eveniment' => 'Eveniment', 'data_eveniment' => 'Data evenimentului', 'nr_persoane' => 'Număr persoane', 'format' => 'Format',
  'localitatea' => 'Localitatea / locul', 'judet' => 'Județul', 'varste' => 'Vârste', 'data_start' => 'Data de început',
  'alergii' => 'Alergii / fără carne', 'telefon' => 'Telefon', 'email' => 'Email',
  'campanie' => 'Promoție', 'comanda' => 'Comanda', 'total' => 'Total estimat', 'data_ridicare' => 'Ziua și ora', 'livrare' => 'Ridicare / livrare', 'adresa' => 'Adresa de livrare',
  'mesaj' => 'Mesaj / mențiuni',
];
$d = [];
foreach ($labels as $k => $_) $d[$k] = field($k, in_array($k, ['mesaj', 'comanda'], true) ? 4000 : 200);

if ($d['nume'] === '' || !preg_match('/^[0-9 +().\-]{9,}$/', $d['telefon'])) answer(false, 'Completați numele și un telefon valid.', 400);
if (($_POST['gdpr'] ?? '') !== 'acord') answer(false, 'Este nevoie de acordul pentru prelucrarea datelor.', 400);
$email = filter_var($d['email'], FILTER_VALIDATE_EMAIL) ? $d['email'] : '';

// Email
$kind = (string)($_POST['tip_cerere'] ?? '');
if (!isset($kinds[$kind])) $kind = $d['eveniment'] !== '' ? 'privat' : 'copii';
if ($kind === 'craciun') $kind = 'comanda';
if ($kind === 'comanda' && $d['comanda'] === '') answer(false, 'Coșul e gol. Adăugați produse și încercați din nou.', 400);
$subject = 'Cerere ofertă ' . $kinds[$kind] . ' – ' . one_line($d['institutia'] ?: ($d['firma'] ?: $d['nume']));
$body = "Cerere nouă de pe " . SITE . " (" . date('d.m.Y H:i') . ")\nTip: " . $kinds[$kind] . "\n\n";
foreach ($labels as $k => $label) if ($d[$k] !== '') $body .= $label . ':' . str_repeat(' ', max(1, 22 - mb_strlen($label . ':'))) . (in_array($k, ['mesaj', 'comanda'], true) ? "\n" : '') . $d[$k] . "\n";
if ($kind === 'comanda') $body .= "\nComanda NU e plătită. Sunați clientul să confirme comanda, ora și plata.\n";
$body .= "\nAcord prelucrare date: da\n";
if ($email === '') $body .= "\n(Nu a lăsat email: răspundeți la telefon.)\n";

$headers = [
  'From: =?UTF-8?B?' . base64_encode('Site Bucătarul copiilor') . '?= <' . FROM . '>',
  'MIME-Version: 1.0',
  'Content-Type: text/plain; charset=UTF-8',
  'Content-Transfer-Encoding: 8bit',
];
if ($email !== '') $headers[] = 'Reply-To: ' . one_line($email);
$sent = @mail(TO, '=?UTF-8?B?' . base64_encode($subject) . '?=', $body, implode("\r\n", $headers), '-f' . FROM);

// Copy outside the web root (delete old entries when no longer needed, see the privacy page)
@file_put_contents(LOG_FILE, json_encode(['la' => date('c'), 'trimis' => $sent, 'tip_cerere' => $kind] + $d, JSON_UNESCAPED_UNICODE) . "\n", FILE_APPEND | LOCK_EX);

$sent ? answer(true) : answer(false, 'Cererea nu a plecat. Sunați-ne la 0743 064 433.', 500);
