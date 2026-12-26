<?php
/**
 * Black Pearls: receives both website forms and emails them to the team.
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
    'contact' => ['name', 'email', 'phone', 'message'], // required fields
    'agence'  => ['name', 'email', 'phone', 'service'],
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
$normalizePhone = fn(string $v): string => preg_replace('/[\s\-()]/u', '', $v);

$errors = [];
foreach ($KINDS[$kind] as $name) {
    if ($field($name) === '') $errors[$name] = $m['required'];
}
foreach ($LIMITS as $name => $max) {
    if (mb_strlen($field($name), 'UTF-8') > $max) $errors[$name] = $m['tooLong'];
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
    'name'         => 'الاسم',
    'email'        => 'البريد الإلكتروني',
    'phone'        => 'رقم الجوال',
    'organization' => 'الجهة',
    'service'      => 'الخدمة المطلوبة',
    'message'      => 'الرسالة',
];
$title = $kind === 'agence' ? 'طلب تسجيل اهتمام (الوكلاء)' : 'رسالة جديدة من نموذج التواصل';

$lines = [$title, str_repeat('-', 30)];
foreach ($labels as $name => $label) {
    $value = $name === 'phone' ? $phone : $field($name);
    if ($value !== '') $lines[] = $label . ': ' . $value;
}
$lines[] = str_repeat('-', 30);
$lines[] = 'لغة الصفحة: ' . ($locale === 'en' ? 'English' : 'العربية');
$lines[] = 'التاريخ: ' . gmdate('Y-m-d H:i') . ' UTC';
$body = implode("\r\n", $lines);

$host = explode(':', $_SERVER['HTTP_HOST'] ?? 'localhost')[0];          // drop any port
$host = preg_replace('/^www\./i', '', preg_replace('/[^a-z0-9.\-]/i', '', $host));
$from = LEAD_FROM !== '' ? LEAD_FROM : 'no-reply@' . $host;
$name = str_replace(["\r", "\n"], ' ', $field('name'));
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

if (!$sent) {
    error_log('[lead] mail() failed for a ' . $kind . ' request');
    respond(500, ['ok' => false]);
}

respond(200, ['ok' => true]);
