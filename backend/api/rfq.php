<?php
declare(strict_types=1);

use Dotenv\Dotenv;
use PHPMailer\PHPMailer\PHPMailer;

$projectRoot = dirname(__DIR__, 2);
require $projectRoot . '/vendor/autoload.php';
Dotenv::createImmutable($projectRoot . '/private')->safeLoad();

function respond(int $status, array $body): void
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($body, JSON_UNESCAPED_SLASHES);
    exit;
}

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
$allowedOrigins = array_filter(array_map(
    'trim',
    explode(',', $_ENV['RFQ_ALLOWED_ORIGINS'] ?? '')
));
$requestHost = parse_url('http://' . ($_SERVER['HTTP_HOST'] ?? ''), PHP_URL_HOST);
$originHost = $origin !== '' ? parse_url($origin, PHP_URL_HOST) : null;
$sameHost = $originHost !== null && $originHost === $requestHost;

if ($origin !== '') {
    if (!$sameHost && !in_array($origin, $allowedOrigins, true)) {
        respond(403, ['error' => 'Request origin is not allowed.']);
    }

    header('Access-Control-Allow-Origin: ' . $origin);
    header('Vary: Origin');
    header('Access-Control-Allow-Methods: POST, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type');
}

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST, OPTIONS');
    respond(405, ['error' => 'Only POST requests are accepted.']);
}

if (stripos($_SERVER['CONTENT_TYPE'] ?? '', 'application/json') !== 0) {
    respond(415, ['error' => 'Send the quote request as JSON.']);
}

$rawBody = file_get_contents('php://input', false, null, 0, 10241);
if ($rawBody === false || strlen($rawBody) > 10240) {
    respond(413, ['error' => 'Request is too large.']);
}

$data = json_decode($rawBody, true);
if (!is_array($data)) {
    respond(400, ['error' => 'Please provide valid quote request details.']);
}

$name = trim(is_string($data['name'] ?? null) ? $data['name'] : '');
$phone = trim(is_string($data['phone'] ?? null) ? $data['phone'] : '');
$email = trim(is_string($data['email'] ?? null) ? $data['email'] : '');
$productId = is_string($data['productId'] ?? null) ? $data['productId'] : '';
$quantityText = is_scalar($data['quantityKg'] ?? null)
    ? trim((string) $data['quantityKg'])
    : '';
$phoneDigits = preg_replace('/\D+/', '', $phone) ?? '';

if (
    preg_match('/\A.{1,100}\z/us', $name) !== 1
    || strlen($phone) > 30
    || strlen($phoneDigits) < 7
    || strlen($phoneDigits) > 15
    || strlen($email) > 254
    || filter_var($email, FILTER_VALIDATE_EMAIL) === false
    || preg_match('/\A[a-z0-9-]{1,64}\z/', $productId) !== 1
    || preg_match('/\A\d+(?:\.\d{1,3})?\z/', $quantityText) !== 1
) {
    respond(400, ['error' => 'Please check the details in your quote request.']);
}

$quantityKg = (float) $quantityText;
if ($quantityKg < 0.1 || $quantityKg > 1000000) {
    respond(400, ['error' => 'Quantity must be between 0.1 and 1,000,000 kg.']);
}

$requiredSettings = [
    'APP_KEY',
    'DB_HOST',
    'DB_PORT',
    'DB_NAME',
    'SMTP_HOST',
    'SMTP_PORT',
    'SMTP_USERNAME',
    'SMTP_PASSWORD',
    'RFQ_TO_EMAIL',
];
foreach ($requiredSettings as $setting) {
    if (empty($_ENV[$setting])) {
        error_log("RFQ configuration is missing {$setting}.");
        respond(500, ['error' => 'The quote service is not configured. Please contact us directly.']);
    }
}

$isLocal = ($_ENV['APP_ENV'] ?? '') === 'local';
$dbUser = trim($_ENV['DB_USER'] ?? '');
$dbPassword = $_ENV['DB_PASSWORD'] ?? '';
if ($isLocal && $dbUser === '') {
    $dbUser = 'root';
}
if ($dbUser === '' || (!$isLocal && $dbPassword === '')) {
    error_log('Database credentials must be configured outside local development.');
    respond(500, ['error' => 'The quote service is not configured. Please contact us directly.']);
}

if (strlen($_ENV['APP_KEY']) < 32 || str_starts_with($_ENV['APP_KEY'], 'replace_')) {
    error_log('APP_KEY must be replaced with a secret of at least 32 characters.');
    respond(500, ['error' => 'The quote service is not configured. Please contact us directly.']);
}

foreach (['DB_PORT', 'SMTP_PORT'] as $portSetting) {
    $port = filter_var($_ENV[$portSetting], FILTER_VALIDATE_INT);
    if ($port === false || $port < 1 || $port > 65535) {
        error_log("{$portSetting} must be a valid port number.");
        respond(500, ['error' => 'The quote service is not configured. Please contact us directly.']);
    }
}

if (!filter_var($_ENV['RFQ_TO_EMAIL'], FILTER_VALIDATE_EMAIL)) {
    error_log('RFQ_TO_EMAIL is not a valid email address.');
    respond(500, ['error' => 'The quote service is not configured. Please contact us directly.']);
}

$pdo = null;
$requestId = null;

try {
    $dsn = sprintf(
        'mysql:host=%s;port=%s;dbname=%s;charset=utf8mb4',
        $_ENV['DB_HOST'],
        $_ENV['DB_PORT'],
        $_ENV['DB_NAME']
    );
    $pdo =     new PDO($dsn, $dbUser, $dbPassword, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES => false,
    ]);

    $clientIp = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
    $ipHash = hash_hmac('sha256', $clientIp, $_ENV['APP_KEY']);
    $rateLimitQuery = $pdo->prepare(
        'SELECT COUNT(*) FROM rfq_requests
         WHERE ip_hash = :ip_hash
           AND created_at >= (NOW() - INTERVAL 15 MINUTE)'
    );
    $rateLimitQuery->execute(['ip_hash' => $ipHash]);
    if ((int) $rateLimitQuery->fetchColumn() >= 5) {
        respond(429, ['error' => 'Too many quote requests. Please try again later.']);
    }

    $productQuery = $pdo->prepare(
        'SELECT product_name, abbreviation
         FROM rfq_products
         WHERE product_id = :product_id'
    );
    $productQuery->execute(['product_id' => $productId]);
    $product = $productQuery->fetch();
    if (!$product) {
        respond(400, ['error' => 'The selected chemical is not available.']);
    }

    $insert = $pdo->prepare(
        'INSERT INTO rfq_requests
            (name, phone, email, product_id, product_name, quantity_kg, email_status, ip_hash)
         VALUES
            (:name, :phone, :email, :product_id, :product_name, :quantity_kg, :email_status, :ip_hash)'
    );
    $insert->execute([
        'name' => $name,
        'phone' => $phone,
        'email' => $email,
        'product_id' => $productId,
        'product_name' => $product['product_name'],
        'quantity_kg' => $quantityKg,
        'email_status' => 'pending',
        'ip_hash' => $ipHash,
    ]);
    $requestId = (int) $pdo->lastInsertId();

    $mailer = new PHPMailer(true);
    $mailer->isSMTP();
    $mailer->Host = $_ENV['SMTP_HOST'];
    $mailer->Port = (int) $_ENV['SMTP_PORT'];
    $mailer->SMTPAuth = true;
    $mailer->Username = $_ENV['SMTP_USERNAME'];
    $mailer->Password = $_ENV['SMTP_PASSWORD'];
    $mailer->CharSet = PHPMailer::CHARSET_UTF8;

    $encryption = strtolower($_ENV['SMTP_ENCRYPTION'] ?? 'tls');
    if ($encryption === 'ssl') {
        $mailer->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS;
    } elseif ($encryption === 'tls') {
        $mailer->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
    } else {
        throw new RuntimeException('SMTP_ENCRYPTION must be either tls or ssl.');
    }

    $fromAddress = trim($_ENV['SMTP_FROM'] ?? '');
    $mailer->setFrom(
        $fromAddress !== '' ? $fromAddress : $_ENV['SMTP_USERNAME'],
        'Milan Chemicals RFQ'
    );
    $mailer->addAddress($_ENV['RFQ_TO_EMAIL']);
    $mailer->addReplyTo($email, $name);
    $mailer->Subject = 'RFQ: ' . $product['product_name'];
    $mailer->Body = implode("\n", [
        'A new request for quotation was submitted.',
        '',
        "Name: {$name}",
        "Phone: {$phone}",
        "Email: {$email}",
        "Chemical: {$product['product_name']} ({$product['abbreviation']})",
        "Quantity requested: {$quantityText} kg",
        "Request ID: {$requestId}",
    ]);
    $mailer->send();

    $markSent = $pdo->prepare(
        "UPDATE rfq_requests SET email_status = 'sent' WHERE id = :id"
    );
    $markSent->execute(['id' => $requestId]);

    respond(200, ['message' => 'Quote request sent successfully.']);
} catch (Throwable $error) {
    error_log('RFQ processing failed: ' . $error->getMessage());

    if ($pdo instanceof PDO && $requestId !== null) {
        try {
            $markFailed = $pdo->prepare(
                "UPDATE rfq_requests SET email_status = 'failed' WHERE id = :id"
            );
            $markFailed->execute(['id' => $requestId]);
        } catch (Throwable $statusError) {
            error_log('Unable to update RFQ email status: ' . $statusError->getMessage());
        }
    }

    respond(500, ['error' => 'Unable to process your request right now. Please try again later.']);
}
