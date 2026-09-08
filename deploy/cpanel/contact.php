<?php
/**
 * Contact form endpoint for static (cPanel/Apache) hosting.
 *
 * The site is exported as static HTML, so there is no Node server to run
 * /api/contact. This does the same job in PHP: validate, render the shared
 * email template, and hand it to Resend over HTTPS.
 *
 * The email design is NOT duplicated here. `npm run build:static` renders
 * src/lib/email-template.ts in token mode into email-template.html /
 * email-template.txt / email-paragraph.html / email-subject.txt, which this
 * file fills in — so the hosted site and local dev send an identical email.
 *
 * SECRETS: never put the API key in this file. It reads, in order:
 *   1. ~/polaris-config.php  (outside public_html — recommended)
 *   2. environment variables (SetEnv in .htaccess, or cPanel's env UI)
 * See deploy/cpanel/README.md.
 */

declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

const MAX_MESSAGE = 5000;
const MAX_FIELD = 200;

function respond(int $status, array $body): never
{
    http_response_code($status);
    echo json_encode($body, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    respond(405, ['error' => 'Method not allowed.']);
}

/** Config: a file above the web root wins, then the environment. */
$config = ['api_key' => '', 'to' => '', 'from' => '', 'logo' => ''];
$configPath = dirname(__DIR__, 2) . '/polaris-config.php';
if (is_readable($configPath)) {
    $loaded = require $configPath;
    if (is_array($loaded)) {
        $config = array_merge($config, $loaded);
    }
}
foreach ([
    'api_key' => 'RESEND_API_KEY',
    'to' => 'CONTACT_TO_EMAIL',
    'from' => 'CONTACT_FROM_EMAIL',
] as $key => $envName) {
    if ($config[$key] === '') {
        $config[$key] = trim((string) (getenv($envName) ?: ''));
    }
}

if ($config['api_key'] === '') {
    error_log('[contact] RESEND_API_KEY is not configured');
    respond(503, ['error' => 'Email delivery is not configured yet.']);
}
if ($config['to'] === '') {
    error_log('[contact] CONTACT_TO_EMAIL is not configured');
    respond(503, ['error' => 'Email delivery is not configured yet.']);
}
if ($config['from'] === '') {
    // Resend's shared sender: only delivers to the account owner's address.
    $config['from'] = ' Polaris Aviation <onboarding@resend.dev>';
}

/** Accept JSON (what the site sends) or a normal form post. */
$raw = file_get_contents('php://input') ?: '';
$input = json_decode($raw, true);
if (!is_array($input)) {
    $input = $_POST;
}
if (!is_array($input)) {
    respond(400, ['error' => 'Malformed request body.']);
}

$field = static fn (string $key): string => trim((string) ($input[$key] ?? ''));

// Honeypot: a person never fills a field they cannot see. Answer 200 so the
// bot believes it worked and does not retry.
if ($field('botField') !== '') {
    respond(200, ['ok' => true]);
}

$name = $field('name');
$email = $field('email');
$phone = $field('phone');
$message = $field('message');

$errors = [];
if ($name === '') {
    $errors['name'] = 'Name is required.';
}
if ($email === '') {
    $errors['email'] = 'Email is required.';
} elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors['email'] = 'Enter a valid email.';
}
if ($message === '') {
    $errors['message'] = 'Message is required.';
}
if ($errors !== []) {
    respond(422, ['errors' => $errors]);
}
if (mb_strlen($message) > MAX_MESSAGE) {
    respond(422, ['errors' => ['message' => 'That message is too long.']]);
}
if (mb_strlen($name) > MAX_FIELD || mb_strlen($email) > MAX_FIELD || mb_strlen($phone) > MAX_FIELD) {
    respond(422, ['errors' => ['name' => 'That value is too long.']]);
}
// Header injection guard: a newline in a single-line field is never legitimate.
if (preg_match('/[\r\n]/', $name . $email . $phone)) {
    respond(422, ['errors' => ['email' => 'Enter a valid email.']]);
}

/** Crude flood control: same IP, more than 5 sends in 10 minutes. */
$bucket = sys_get_temp_dir() . '/polaris-contact-' . md5((string) ($_SERVER['REMOTE_ADDR'] ?? 'unknown'));
$hits = array_values(array_filter(
    is_readable($bucket) ? (array) json_decode((string) file_get_contents($bucket), true) : [],
    static fn ($t): bool => is_int($t) && $t > time() - 600
));
if (count($hits) >= 5) {
    respond(429, ['error' => 'Too many messages just now. Please try again shortly.']);
}
$hits[] = time();
@file_put_contents($bucket, json_encode($hits));

/** Load the generated template artifacts. */
$dir = __DIR__;
$read = static function (string $file) use ($dir): string {
    $path = $dir . '/' . $file;
    $contents = is_readable($path) ? file_get_contents($path) : false;
    if ($contents === false) {
        error_log("[contact] missing template artifact: {$file}");
        respond(500, ['error' => 'We could not send your message. Please email us directly.']);
    }
    return $contents;
};

$html = $read('email-template.html');
$text = $read('email-template.txt');
$subject = trim($read('email-subject.txt'));
$paragraph = trim($read('email-paragraph.html'));

$esc = static fn (string $value): string => htmlspecialchars($value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');

/** Same paragraph handling as the TypeScript renderer. */
$blocks = preg_split('/\R{2,}/', $message) ?: [$message];
$messageHtml = '';
foreach ($blocks as $block) {
    $block = $esc($block);
    $block = preg_replace('/\R/', '<br />', $block) ?? $block;
    $messageHtml .= str_replace('{{TEXT}}', $block, $paragraph);
}

$stamp = (new DateTimeImmutable('now', new DateTimeZone('Asia/Kolkata')))->format('j M Y, g:i a');

$preheaderSource = $name . ' · ' . $email . ($phone !== '' ? ' · ' . $phone : '')
    . ' — ' . mb_substr((string) preg_replace('/\s+/', ' ', $message), 0, 110);

/**
 * Strip or fill the optional phone row.
 *
 * $stripLine is for the plain-text part, where the phone occupies a whole line
 * and leaving its newline behind produces a stray blank line. In the HTML the
 * markers sit inside existing indentation, so the newline must stay.
 */
$applyPhone = static function (string $body, bool $stripLine = false) use ($phone, $esc): string {
    if ($phone === '') {
        $pattern = $stripLine
            ? '/<!--PHONE_START-->.*?<!--PHONE_END-->\R?/s'
            : '/<!--PHONE_START-->.*?<!--PHONE_END-->/s';
        return (string) preg_replace($pattern, '', $body);
    }
    $body = str_replace(['<!--PHONE_START-->', '<!--PHONE_END-->'], '', $body);
    return str_replace(
        ['{{PHONE_HREF}}', '{{PHONE}}'],
        [$esc((string) preg_replace('/[^\d+]/', '', $phone)), $esc($phone)],
        $body
    );
};

$html = $applyPhone($html);
$html = str_replace(
    ['{{NAME}}', '{{EMAIL}}', '{{MESSAGE_HTML}}', '{{STAMP}}', '{{PREHEADER}}'],
    [$esc($name), $esc($email), $messageHtml, $esc($stamp), $esc($preheaderSource)],
    $html
);

$text = $applyPhone($text, true);
$text = str_replace(
    ['{{NAME}}', '{{EMAIL}}', '{{MESSAGE_TEXT}}', '{{STAMP}}'],
    [$name, $email, $message, $stamp],
    $text
);
// The plain-text part keeps the phone markers as literal text otherwise.
$text = str_replace(['<!--PHONE_START-->', '<!--PHONE_END-->'], '', $text);

$subject = str_replace('{{NAME}}', $name, $subject);

$payload = [
    'from' => $config['from'],
    'to' => $config['to'],
    'subject' => $subject,
    'reply_to' => $email,
    'html' => $html,
    'text' => $text,
];

/** Inline logo, so the header shows the real lockup. Optional by design. */
$logoPath = $config['logo'] !== '' ? $config['logo'] : $dir . '/polaris_lockup_email.png';
if (is_readable($logoPath)) {
    $bytes = file_get_contents($logoPath);
    if ($bytes !== false) {
        $payload['attachments'] = [[
            'filename' => 'polaris-lockup.png',
            'content' => base64_encode($bytes),
            'content_type' => 'image/png',
            'content_id' => 'polaris-lockup',
        ]];
    }
}

$curl = curl_init('https://api.resend.com/emails');
curl_setopt_array($curl, [
    CURLOPT_POST => true,
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_TIMEOUT => 20,
    CURLOPT_HTTPHEADER => [
        'Authorization: Bearer ' . $config['api_key'],
        'Content-Type: application/json',
    ],
    CURLOPT_POSTFIELDS => json_encode($payload, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE),
]);

$response = curl_exec($curl);
$status = (int) curl_getinfo($curl, CURLINFO_RESPONSE_CODE);
$curlError = curl_error($curl);
curl_close($curl);

if ($response === false || $status === 0) {
    error_log('[contact] transport failure: ' . $curlError);
    respond(502, ['error' => 'We could not send your message. Please try again, or email us directly.']);
}

if ($status >= 300) {
    // Log the provider's reason for the operator; never show it to the visitor.
    error_log('[contact] resend responded ' . $status . ': ' . (string) $response);
    respond(502, ['error' => 'We could not send your message. Please try again, or email us directly.']);
}

respond(200, ['ok' => true]);
