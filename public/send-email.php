<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=UTF-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

function respondJson(int $statusCode, string $status, string $message, array $extra = []): void
{
    http_response_code($statusCode);
    echo json_encode(array_merge([
        'status' => $status,
        'message' => $message,
    ], $extra), JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respondJson(405, 'error', 'Method not allowed. Please submit the form using POST.');
}

function substrSafe(string $value, int $length): string
{
    if (function_exists('mb_substr')) {
        return mb_substr($value, 0, $length, 'UTF-8');
    }
    return substr($value, 0, $length);
}

function strlenSafe(string $value): int
{
    if (function_exists('mb_strlen')) {
        return mb_strlen($value, 'UTF-8');
    }
    return strlen($value);
}

function hasHeaderInjection(string $value): bool
{
    return preg_match('/[\r\n\0]/', $value) === 1;
}

function cleanSingleLine($raw, int $maxLength = 200): string
{
    if (!is_string($raw) && !is_numeric($raw)) {
        return '';
    }
    $str = (string) $raw;
    $str = preg_replace('/[\x00-\x1F\x7F]+/u', ' ', $str) ?? '';
    $str = preg_replace('/\s+/u', ' ', trim($str)) ?? '';
    return substrSafe($str, $maxLength);
}

function cleanMultiline($raw, int $maxLength = 5000): string
{
    if (!is_string($raw) && !is_numeric($raw)) {
        return '';
    }
    $str = str_replace(["\r\n", "\r"], "\n", (string) $raw);
    $str = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]+/u', '', $str) ?? '';
    return substrSafe(trim($str), $maxLength);
}

$input = $_POST;
if (empty($input)) {
    $rawBody = file_get_contents('php://input');
    if (is_string($rawBody) && trim($rawBody) !== '') {
        $decoded = json_decode($rawBody, true);
        if (is_array($decoded)) {
            $input = $decoded;
        }
    }
}

$to = 'info@aldhaferinternational.com';
$from = 'noreply@aldhaferinternational.com';

$rawEmail = isset($input['email']) && is_string($input['email']) ? $input['email'] : '';
if (hasHeaderInjection($rawEmail)) {
    respondJson(400, 'error', 'Invalid email address format.');
}

$email = cleanSingleLine($rawEmail, 254);
if ($email === '' || filter_var($email, FILTER_VALIDATE_EMAIL) === false) {
    respondJson(400, 'error', 'Please enter a valid corporate email address.');
}

$formType = cleanSingleLine($input['formType'] ?? 'proposal', 32);
$submittedTimestamp = gmdate('Y-m-d H:i:s') . ' UTC';

if ($formType === 'callback') {
    $subjectText = 'Engineering Callback Request - ' . $email;
    $bodyLines = [
        'Al-Dhafer International Engineering Desk,',
        '',
        'A visitor requested an engineering callback via the website footer form:',
        '',
        'Business Email: ' . $email,
        'Submitted At: ' . $submittedTimestamp,
    ];
    $body = implode("\r\n", $bodyLines);
    $referenceId = '';
} else {
    $fullName = cleanSingleLine($input['fullName'] ?? '', 150);
    if (strlenSafe($fullName) < 2) {
        respondJson(400, 'error', 'Please enter your full name or engineering contact.');
    }

    $organization = cleanSingleLine($input['organization'] ?? '', 200);
    if (strlenSafe($organization) < 2) {
        respondJson(400, 'error', 'Please specify your company or authority name.');
    }

    $phone = cleanSingleLine($input['phone'] ?? '', 50);
    if ($phone !== '') {
        $digits = preg_replace('/\D+/', '', $phone) ?? '';
        if (strlen($digits) < 7) {
            respondJson(400, 'error', 'If provided, please enter a valid contact number (at least 7 digits).');
        }
    }

    $divisionMap = [
        'tank-calibration' => 'Tank Calibration & ATG',
        'civil-water' => 'Civil & Water Engineering',
        'advisory-training' => 'Feasibility & Training',
        'industrial-trading' => 'Industrial Trading',
    ];
    $divisionPrefixMap = [
        'tank-calibration' => 'ADT-3DLS',
        'civil-water' => 'ADC-WRE',
        'advisory-training' => 'ADA-FEAS',
        'industrial-trading' => 'ADI-TRD',
    ];

    $divisionKey = cleanSingleLine($input['division'] ?? 'tank-calibration', 64);
    if (!isset($divisionMap[$divisionKey])) {
        respondJson(400, 'error', 'Please select a valid service division.');
    }
    $divisionLabel = $divisionMap[$divisionKey];

    $location = cleanSingleLine($input['location'] ?? 'Muscat, Oman', 200);
    if ($location === '') {
        $location = 'Muscat, Oman';
    }

    $scopeSummary = cleanMultiline($input['scopeSummary'] ?? '', 5000);
    if (strlenSafe($scopeSummary) < 12) {
        respondJson(400, 'error', 'Please provide at least 12 characters describing your site or project scope.');
    }

    $rawReference = cleanSingleLine($input['referenceId'] ?? '', 64);
    if ($rawReference !== '' && preg_match('/^[A-Z0-9\-]+$/', $rawReference) === 1) {
        $referenceId = $rawReference;
    } else {
        $referenceId = $divisionPrefixMap[$divisionKey] . '-' . gmdate('Y') . '-' . substr((string) time(), -5);
    }

    $subjectText = sprintf(
        'Technical Proposal Request [%s] - %s (%s)',
        $referenceId,
        $divisionLabel,
        $organization
    );

    $bodyLines = [
        'Al-Dhafer International Engineering Desk,',
        '',
        'A new Technical Proposal Request has been submitted through the website:',
        '',
        'Reference ID: ' . $referenceId,
        'Submitted At: ' . $submittedTimestamp,
        'Service Division: ' . $divisionLabel,
        'Full Name: ' . $fullName,
        'Company / Authority: ' . $organization,
        'Corporate Email: ' . $email,
        'Direct Phone: ' . ($phone !== '' ? $phone : 'Not provided'),
        'Project Location: ' . $location,
        '',
        'Technical Scope & Tank / Site Details:',
        $scopeSummary,
    ];
    $body = implode("\r\n", $bodyLines);
}

$encodedSubject = '=?UTF-8?B?' . base64_encode($subjectText) . '?=';
$headers = [
    'From: ' . $from,
    'Reply-To: ' . $email,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'X-Mailer: PHP/' . phpversion(),
];

$sent = @mail($to, $encodedSubject, $body, implode("\r\n", $headers));

if (!$sent) {
    respondJson(
        500,
        'error',
        'Unable to send your request via the mail server right now. Please email info@aldhaferinternational.com directly or call +968-91175743.'
    );
}

$responseExtra = $referenceId !== '' ? ['referenceId' => $referenceId] : [];
respondJson(
    200,
    'success',
    'Your request has been delivered to info@aldhaferinternational.com.',
    $responseExtra
);
