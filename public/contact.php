<?php
/**
 * Black Pearls: receives both website forms, emails them to the team and (optionally)
 * adds each one as a row in a Google Sheet.
 *   - "contact": the Contact page form
 *   - "agence":  the agencies interest form on the Services page
 *
 * The form (components/contact/LeadForm.jsx) posts JSON here. The rules below match
 * lib/leadValidation.js, so the server checks exactly what the browser checks.
 *
 * Needs PHP 7.4+ with mail() enabled (standard on cPanel hosting).
 */

// ─────────────────────────── Settings ───────────────────────────
// Who receives the requests (separate several addresses with commas).
const LEAD_TO = 'info@blackpearls.sa';

// Sender address. Use an address on the site's own domain, or the hosting's mail server
// may reject or junk the message. Leave '' to use no-reply@<this domain>.
const LEAD_FROM = '';

// Google Sheets: paste the Web app URL from the Apps Script (docs/google-sheet-leads.gs)
// and the same secret you set there. Leave both '' to send by email only.
const SHEET_URL = '';
const SHEET_SECRET = '';
// ────────────────────────────────────────────────────────────────

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

function respond(int $status, array $body): void
{
    http_response_code($status);
    echo json_encode($body, JSON_UNESCAPED_UNICODE);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, ['ok' => false]);
}

$raw = file_get_contents('php://input', false, null, 0, 20000);
$data = json_decode($raw ?: '', true);
$locale = (is_array($data) && ($data['locale'] ?? '') === 'en') ? 'en' : 'ar';

$MESSAGES = [
    'ar' => [
        'required' => 'هذا الحقل مطلوب.',
        'tooLong'  => 'النص أطول من المسموح.',
        'email'    => 'يرجى إدخال بريد إلكتروني صحيح.',
        'phone'    => 'يرجى إدخال رقم جوال سعودي صحيح يبدأ بـ 05.',
        'unknown'  => 'نوع الطلب غير معروف.',
        'invalid'  => 'طلب غير صالح.',
    ],
    'en' => [
        'required' => 'This field is required.',
        'tooLong'  => 'This text is too long.',
        'email'    => 'Please enter a valid email address.',
        'phone'    => 'Please enter a valid Saudi mobile number starting with 05.',
        'unknown'  => 'Unknown request type.',
        'invalid'  => 'Invalid request.',
    ],
];
$m = $MESSAGES[$locale];

if (!is_array($data)) {
    respond(400, ['ok' => false, 'errors' => ['_form' => $m['invalid']]]);
}

// Spam trap: real visitors never see or fill this field.
if (!empty($data['website'])) {
    respond(200, ['ok' => true]);
}

$KINDS = [
    'contact' => ['type', 'name', 'email', 'message'], // required fields (mobile is optional)
    'agence'  => ['role', 'email'], // launch-notice list: who they are + where to write
];
$LIMITS = ['name' => 120, 'email' => 160, 'phone' => 20, 'organization' => 160, 'service' => 160, 'message' => 4000];

$kind = (string)($data['kind'] ?? '');
if (!isset($KINDS[$kind])) {
    respond(422, ['ok' => false, 'errors' => ['_form' => $m['unknown']]]);
}

$field = function (string $name) use ($data): string {
    $v = $data[$name] ?? '';
    return is_scalar($v) ? trim((string)$v) : '';
};
// Arabic-Indic (٠-٩) and Persian (۰-۹) digits become 0-9 before checking the number.
$normalizePhone = function (string $v): string {
    $v = strtr($v, [
        '٠' => '0', '١' => '1', '٢' => '2', '٣' => '3', '٤' => '4', '٥' => '5', '٦' => '6', '٧' => '7', '٨' => '8', '٩' => '9',
        '۰' => '0', '۱' => '1', '۲' => '2', '۳' => '3', '۴' => '4', '۵' => '5', '۶' => '6', '۷' => '7', '۸' => '8', '۹' => '9',
    ]);
    return preg_replace('/[\s\-()]/u', '', $v);
};

$errors = [];
foreach ($KINDS[$kind] as $name) {
    if ($field($name) === '') $errors[$name] = $m['required'];
}
foreach ($LIMITS as $name => $max) {
    if (mb_strlen($field($name), 'UTF-8') > $max) $errors[$name] = $m['tooLong'];
}
$ROLES = ['client' => 'عميل يبحث عن خدمة إعلامية', 'agency' => 'وكالة', 'freelancer' => 'مستقل'];
$TYPES = ['partnership' => 'شراكة', 'service' => 'طلب خدمة', 'inquiry' => 'استفسار عام'];
if ($kind === 'contact' && !isset($errors['type']) && !isset($TYPES[$field('type')])) {
    $errors['type'] = $m['required'];
}
if ($kind === 'agence' && !isset($errors['role']) && !isset($ROLES[$field('role')])) {
    $errors['role'] = $m['required'];
}
$email = $field('email');
if (!isset($errors['email']) && $email !== '' && !preg_match('/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/u', $email)) {
    $errors['email'] = $m['email'];
}
$phone = $normalizePhone($field('phone'));
if (!isset($errors['phone']) && $phone !== '' && !preg_match('/^(05\d{8}|\+9665\d{8}|9665\d{8})$/', $phone)) {
    $errors['phone'] = $m['phone'];
}
if ($errors) {
    respond(422, ['ok' => false, 'errors' => $errors]);
}

// ─── Build and send the email ───
$labels = [
    'type'         => 'نوع الطلب',
    'role'         => 'الصفة',
    'name'         => 'الاسم',
    'email'        => 'البريد الإلكتروني',
    'phone'        => 'رقم الجوال',
    'organization' => 'الجهة',
    'service'      => 'الخدمة المطلوبة',
    'message'      => 'الرسالة',
];
$title = $kind === 'agence'
    ? 'تسجيل اهتمام بمنصة أيجنس (' . ($ROLES[$field('role')] ?? '') . ')'
    : 'رسالة جديدة من نموذج التواصل (' . ($TYPES[$field('type')] ?? '') . ')';

$lines = [$title, str_repeat('-', 30)];
foreach ($labels as $name => $label) {
    if ($name === 'phone') {
        $value = $phone;
    } elseif ($name === 'role') {
        $value = $ROLES[$field('role')] ?? '';
    } elseif ($name === 'type') {
        $value = $kind === 'contact' ? ($TYPES[$field('type')] ?? '') : '';
    } else {
        $value = $field($name);
    }
    if ($value !== '') $lines[] = $label . ': ' . $value;
}
$lines[] = str_repeat('-', 30);
$lines[] = 'لغة الصفحة: ' . ($locale === 'en' ? 'English' : 'العربية');
$lines[] = 'المصدر: موقع اللؤلؤ الأسود';
$lines[] = 'التاريخ: ' . gmdate('Y-m-d H:i') . ' UTC';
$body = implode("\r\n", $lines);

$host = explode(':', $_SERVER['HTTP_HOST'] ?? 'localhost')[0];          // drop any port
$host = preg_replace('/^www\./i', '', preg_replace('/[^a-z0-9.\-]/i', '', $host));
$from = LEAD_FROM !== '' ? LEAD_FROM : 'no-reply@' . $host;
$name = str_replace(["\r", "\n"], ' ', $field('name') !== '' ? $field('name') : $email);
$replyTo = filter_var($email, FILTER_VALIDATE_EMAIL) ? $email : $from;

$subject = '=?UTF-8?B?' . base64_encode($title . ' - ' . $name) . '?=';
$headers = implode("\r\n", [
    'From: =?UTF-8?B?' . base64_encode('موقع اللؤلؤ الأسود') . '?= <' . $from . '>',
    'Reply-To: ' . $replyTo,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
]);

$sent = @mail(LEAD_TO, $subject, $body, $headers, '-f' . $from);
if (!$sent) error_log('[lead] mail() failed for a ' . $kind . ' request');

// ─── Copy the request into the Google Sheet ───
$saved = false;
if (SHEET_URL !== '') {
    $row = [
        'secret'       => SHEET_SECRET,
        'kind'         => $kind,
        'type'         => $kind === 'contact' ? ($TYPES[$field('type')] ?? '') : '',
        'role'         => $kind === 'agence' ? ($ROLES[$field('role')] ?? '') : '',
        'name'         => $field('name'),
        'email'        => $email,
        'phone'        => $phone,
        'organization' => $field('organization'),
        'service'      => $field('service'),
        'message'      => $field('message'),
        'locale'       => $locale,
        'source'       => 'blackpearls', // the Agence list may also get sign-ups from Agence's own site
    ];
    $ch = curl_init(SHEET_URL);
    curl_setopt_array($ch, [
        CURLOPT_POST           => true,
        CURLOPT_POSTFIELDS     => json_encode($row, JSON_UNESCAPED_UNICODE),
        CURLOPT_HTTPHEADER     => ['Content-Type: application/json'],
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_FOLLOWLOCATION => true, // Apps Script answers through a redirect
        CURLOPT_TIMEOUT        => 10,
    ]);
    $reply = curl_exec($ch);
    curl_close($ch);
    $saved = is_string($reply) && strpos($reply, '"ok":true') !== false;
    if (!$saved) error_log('[lead] Google Sheet did not accept a ' . $kind . ' request');
}

// The visitor sees success if the request reached the team by at least one route.
if (!$sent && !$saved) {
    respond(500, ['ok' => false]);
}

respond(200, ['ok' => true]);