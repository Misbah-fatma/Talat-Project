<?php
// PHP version of the form email script, for shared hosting (Hostinger, cPanel, GoDaddy...). Sends through Resend.
// Settings: create hyenex-mail-config.php ONE FOLDER ABOVE public_html (so it can't be downloaded), containing:
//   <?php return ['RESEND_API_KEY' => 're_...', 'LEAD_TO' => 'maazin@hyenexglobal.com', 'LEAD_FROM' => 'Hyenex Global Website <website@hyenexglobal.com>'];
// (A config.php next to this file also works. LEAD_FROM is optional; see server/lead.mjs.)
header('Content-Type: application/json');
function out($code, $arr) { http_response_code($code); echo json_encode($arr); exit; }
function clean($v, $max = 500) { return mb_substr(trim(preg_replace('/[\r\n]+/', ' ', (string)$v)), 0, $max); }

if ($_SERVER['REQUEST_METHOD'] !== 'POST') out(405, ['success' => false, 'message' => 'Method not allowed']);
$cfg = [];
foreach ([__DIR__ . '/../../hyenex-mail-config.php', __DIR__ . '/config.php'] as $f) if (is_file($f)) { $cfg = include $f; break; }
$key = $cfg['RESEND_API_KEY'] ?? getenv('RESEND_API_KEY');
$to = array_values(array_filter(array_map('trim', explode(',', $cfg['LEAD_TO'] ?? getenv('LEAD_TO') ?: ''))));
$from = $cfg['LEAD_FROM'] ?? (getenv('LEAD_FROM') ?: 'Hyenex Global Website <onboarding@resend.dev>');
if (!$key || !$to) out(500, ['success' => false, 'message' => 'Email is not configured']);

$d = json_decode(file_get_contents('php://input'), true);
if (!is_array($d)) out(400, ['success' => false, 'message' => 'Bad request']);
if (!empty($d['_honey'])) out(200, ['success' => true]);
$f = ['Name' => clean($d['name'] ?? '', 120), 'Phone' => clean($d['phone'] ?? '', 40), 'Email' => clean($d['email'] ?? '', 160),
      'Service' => clean($d['service'] ?? '', 120), 'Source' => clean($d['source'] ?? '', 60)];
$message = mb_substr(trim((string)($d['message'] ?? '')), 0, 5000);
if ($f['Name'] === '') out(400, ['success' => false, 'message' => 'Name is required']);
if ($f['Phone'] === '' && $f['Email'] === '') out(400, ['success' => false, 'message' => 'A phone number or email is required']);

// Branded email (same design as server/email-template.mjs; keep the two in step).
$h = fn($v) => htmlspecialchars((string)$v, ENT_QUOTES, 'UTF-8');
$INK = '#2f221b'; $TEXT = '#4a423f'; $MUTED = '#8a7f76'; $GOLD = '#b98b3e'; $LINE = '#e7e3da'; $PAPER = '#f6f5f1'; $BG = '#efece6';
$FONT = "-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif";
$name = $f['Name']; $phone = $f['Phone']; $email = $f['Email']; $service = $f['Service'];
$when = (new DateTime('now', new DateTimeZone('Asia/Kolkata')))->format('j M Y, g:i a') . ' IST';
$isContact = $f['Source'] === 'Contact page';
$kind = $isContact ? 'Contact enquiry' : 'Quote request';
$tel = preg_replace('/[^\d+]/', '', $phone);
$subject = 'New ' . strtolower($kind) . ': ' . ($service ?: 'General enquiry') . ' — ' . $name;
$row = fn($label, $value) => "<tr><td style=\"padding:14px 0;border-bottom:1px solid $LINE;width:130px;vertical-align:top;font:600 12px/1.5 $FONT;letter-spacing:.08em;text-transform:uppercase;color:$MUTED\">$label</td><td style=\"padding:14px 0;border-bottom:1px solid $LINE;vertical-align:top;font:15px/1.5 $FONT;color:$INK\">$value</td></tr>";
$link = fn($href, $t) => "<a href=\"$href\" style=\"color:$INK;text-decoration:none;border-bottom:1px solid $GOLD\">" . $h($t) . '</a>';
$btn = fn($href, $t, $primary) => "<a href=\"$href\" style=\"display:inline-block;margin:0 8px 8px 0;padding:12px 22px;border-radius:4px;font:600 14px/1 $FONT;text-decoration:none;" . ($primary ? "background:$INK;color:#ffffff" : "background:#ffffff;color:$INK;border:1px solid $INK") . "\">$t</a>";
$rows = $row('Name', $h($name)) . ($phone !== '' ? $row('Phone', $link("tel:$tel", $phone)) : '') . ($email !== '' ? $row('Email', $link('mailto:' . $h($email), $email)) : '') . $row('Service', $h($service ?: 'Not specified'));
$buttons = ($email !== '' ? $btn('mailto:' . $h($email) . '?subject=' . rawurlencode('Re: your enquiry with Hyenex Global'), 'Reply to ' . $h(explode(' ', $name)[0]), true) : '') . ($phone !== '' ? $btn("tel:$tel", 'Call now', $email === '') : '');
$preheader = $h($name . ' — ' . ($service ?: 'General enquiry') . ($phone !== '' ? ' · ' . $phone : ''));
$html = "<!DOCTYPE html><html><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><title>" . $h($subject) . "</title></head>
<body style=\"margin:0;padding:0;background:$BG\"><div style=\"display:none;max-height:0;overflow:hidden;opacity:0\">$preheader</div>
<table role=\"presentation\" width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" style=\"background:$BG\"><tr><td align=\"center\" style=\"padding:32px 16px\">
<table role=\"presentation\" width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" style=\"max-width:600px;background:#ffffff;border-radius:6px;overflow:hidden;border:1px solid $LINE\">
<tr><td style=\"background:$INK;padding:26px 36px\"><div style=\"font:800 20px/1 $FONT;letter-spacing:.14em;color:#ffffff\">HYENEX <span style=\"color:$GOLD\">GLOBAL</span></div><div style=\"font:500 10px/1 $FONT;letter-spacing:.3em;color:#bfb3a5;margin-top:7px\">PRIVATE LIMITED</div></td></tr>
<tr><td style=\"height:3px;background:$GOLD;font-size:0;line-height:0\">&nbsp;</td></tr>
<tr><td style=\"padding:34px 36px 8px\"><div style=\"font:700 11px/1 $FONT;letter-spacing:.2em;text-transform:uppercase;color:$GOLD\">New $kind</div>
<h1 style=\"margin:12px 0 6px;font:700 24px/1.3 $FONT;color:$INK\">" . $h($name) . ' is interested in ' . $h($service ?: 'your services') . "</h1>
<div style=\"font:14px/1.5 $FONT;color:$MUTED\">Received $when via the website " . ($isContact ? 'contact form' : 'quote form') . "</div></td></tr>
<tr><td style=\"padding:16px 36px 0\"><table role=\"presentation\" width=\"100%\" cellpadding=\"0\" cellspacing=\"0\">$rows</table></td></tr>"
. ($message !== '' ? "<tr><td style=\"padding:26px 36px 0\"><div style=\"font:600 12px/1.5 $FONT;letter-spacing:.08em;text-transform:uppercase;color:$MUTED;margin-bottom:10px\">Shipment details</div><div style=\"background:$PAPER;border-left:3px solid $GOLD;padding:16px 18px;font:15px/1.6 $FONT;color:$TEXT;white-space:pre-wrap\">" . $h($message) . '</div></td></tr>' : '')
. ($buttons !== '' ? "<tr><td style=\"padding:28px 36px 8px\">$buttons</td></tr>" : '')
. "<tr><td style=\"padding:26px 36px 30px\"><div style=\"border-top:1px solid $LINE;padding-top:18px;font:12px/1.6 $FONT;color:$MUTED\">Sent automatically from the Hyenex Global website. Replying to this email goes straight to " . ($email !== '' ? $h($email) : 'the sender') . ".</div></td></tr>
</table><div style=\"max-width:600px;padding:18px 8px 0;font:12px/1.6 $FONT;color:$MUTED;text-align:center\">Hyenex Global Private Limited · Office No. 35, Ground Floor, NBC Complex, Sector 11, CBD Belapur, Navi Mumbai 400614</div>
</td></tr></table></body></html>";
$text = 'New ' . strtolower($kind) . " — $when\n\nName: $name\n" . ($phone !== '' ? "Phone: $phone\n" : '') . ($email !== '' ? "Email: $email\n" : '') . 'Service: ' . ($service ?: 'Not specified') . "\n" . ($message !== '' ? "\nShipment details:\n$message\n" : '');
$payload = ['from' => $from, 'to' => $to, 'subject' => $subject, 'html' => $html, 'text' => $text];
if (filter_var($f['Email'], FILTER_VALIDATE_EMAIL)) $payload['reply_to'] = $f['Email'];

$ctx = stream_context_create(['http' => ['method' => 'POST', 'timeout' => 15, 'ignore_errors' => true,
  'header' => "Authorization: Bearer $key\r\nContent-Type: application/json\r\n", 'content' => json_encode($payload)]]);
$resp = @file_get_contents('https://api.resend.com/emails', false, $ctx);
$status = isset($http_response_header[0]) && preg_match('/\s(\d{3})\s?/', $http_response_header[0], $m) ? (int)$m[1] : 0;
if ($status < 200 || $status >= 300) { error_log("send-lead: Resend said $status $resp"); out(502, ['success' => false, 'message' => 'Could not send email']); }
out(200, ['success' => true]);
