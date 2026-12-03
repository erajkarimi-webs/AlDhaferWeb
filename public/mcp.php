<?php
/**
 * Read-only MCP server (Streamable HTTP transport, JSON responses), served at
 * /mcp through .htaccess. Self-contained: content is read from index.md and
 * llms.txt in the same folder, so editing those files updates the answers.
 * Needs PHP 7.4+.
 */
declare(strict_types=1);

header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Accept, Mcp-Session-Id, Mcp-Protocol-Version, Last-Event-ID');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

const PROTOCOL_VERSION = '2025-06-18';
const SUPPORTED_VERSIONS = ['2025-11-25', '2025-06-18', '2025-03-26', '2024-11-05'];
const SERVER_INFO = ['name' => 'com.aldhaferinternational/site', 'title' => 'Al-Dhafer International', 'version' => '1.0.0'];
const ORIGIN = 'https://aldhaferinternational.com';

const CONTACT_TEXT = "Company: Al-Dhafer International for Investment & Development LLC\n"
    . "Address: Al Hail North St., Seeb, Muscat 121, Sultanate of Oman\n"
    . "Email: info@aldhaferinternational.com\n"
    . "Phone: +968-91175743\n"
    . "Hours: Sunday–Thursday, 9:00 AM – 5:00 PM (Gulf Standard Time)\n"
    . "Contact page: https://aldhaferinternational.com/contact";

function sendJson(int $status, $payload): void
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function rpcResult($id, $result): array
{
    return ['jsonrpc' => '2.0', 'id' => $id, 'result' => $result];
}

function rpcError($id, int $code, string $message): array
{
    return ['jsonrpc' => '2.0', 'id' => $id, 'error' => ['code' => $code, 'message' => $message]];
}

function textResult(string $text, bool $isError = false): array
{
    $r = ['content' => [['type' => 'text', 'text' => $text]]];
    if ($isError) {
        $r['isError'] = true;
    }
    return $r;
}

function readDoc(string $file): string
{
    $text = @file_get_contents(__DIR__ . '/' . $file);
    return is_string($text) ? $text : '';
}

/** Documents the server exposes: uri => [file, title, mimeType]. */
function docs(): array
{
    return [
        ORIGIN . '/index.md' => ['index.md', 'Company profile', 'text/markdown'],
        ORIGIN . '/llms.txt' => ['llms.txt', 'Site guide for AI agents', 'text/plain'],
    ];
}

function tools(): array
{
    $ro = ['readOnlyHint' => true, 'destructiveHint' => false, 'idempotentHint' => true, 'openWorldHint' => false];
    $none = ['type' => 'object', 'properties' => new stdClass(), 'additionalProperties' => false];
    return [
        [
            'name' => 'get_company_profile',
            'title' => 'Company profile',
            'description' => 'Summary of Al-Dhafer International: services, key facts, divisions, clients, FAQs and contact details (Markdown).',
            'inputSchema' => $none,
            'annotations' => $ro,
        ],
        [
            'name' => 'get_contact_details',
            'title' => 'Contact details',
            'description' => 'Address, email, phone number and office hours of Al-Dhafer International in Muscat, Oman.',
            'inputSchema' => $none,
            'annotations' => $ro,
        ],
        [
            'name' => 'search_site',
            'title' => 'Search website',
            'description' => 'Keyword search across the company profile and site guide. Returns matching sections.',
            'inputSchema' => [
                'type' => 'object',
                'properties' => [
                    'query' => ['type' => 'string', 'minLength' => 2, 'description' => 'Words to search for, e.g. "ATG probes" or "flood".'],
                ],
                'required' => ['query'],
                'additionalProperties' => false,
            ],
            'annotations' => $ro,
        ],
    ];
}

function searchSite(string $query): array
{
    $terms = array_values(array_filter(
        preg_split('/\s+/', strtolower(trim($query))) ?: [],
        static function ($t) { return strlen($t) > 1; }
    ));
    if (!$terms) {
        return textResult('Provide a query of at least 2 characters.', true);
    }
    $hits = [];
    $order = 0;
    foreach (docs() as $uri => [$file, $title]) {
        foreach (preg_split('/\n\s*\n/', readDoc($file)) ?: [] as $block) {
            $lower = strtolower($block);
            $score = 0;
            foreach ($terms as $t) {
                if (strpos($lower, $t) !== false) {
                    $score++;
                }
            }
            if ($score > 0) {
                $hits[] = ['score' => $score, 'order' => $order++, 'out' => "[$title]($uri)\n" . trim($block)];
            }
        }
    }
    usort($hits, static function ($a, $b) { return [$b['score'], $a['order']] <=> [$a['score'], $b['order']]; });
    if (!$hits) {
        return textResult('No matches found.');
    }
    return textResult(implode("\n\n---\n\n", array_column(array_slice($hits, 0, 8), 'out')));
}

function handleMessage($msg): ?array
{
    if (!is_array($msg)) {
        return rpcError(null, -32600, 'Invalid Request');
    }
    $hasId = array_key_exists('id', $msg);
    $id = $msg['id'] ?? null;
    if (($msg['jsonrpc'] ?? null) !== '2.0' || !is_string($msg['method'] ?? null)) {
        return rpcError($id, -32600, 'Invalid Request');
    }
    if (!$hasId) {
        return null; // notification, e.g. notifications/initialized
    }
    $params = is_array($msg['params'] ?? null) ? $msg['params'] : [];

    switch ($msg['method']) {
        case 'initialize':
            $requested = is_string($params['protocolVersion'] ?? null) ? $params['protocolVersion'] : '';
            return rpcResult($id, [
                'protocolVersion' => in_array($requested, SUPPORTED_VERSIONS, true) ? $requested : PROTOCOL_VERSION,
                'capabilities' => [
                    'tools' => ['listChanged' => false],
                    'resources' => ['subscribe' => false, 'listChanged' => false],
                ],
                'serverInfo' => SERVER_INFO,
                'instructions' => 'Read-only information about Al-Dhafer International (Muscat, Oman): 3D laser tank calibration, ATG systems, civil & water engineering, feasibility studies and trading. Start with get_company_profile.',
            ]);

        case 'ping':
            return rpcResult($id, new stdClass());

        case 'tools/list':
            return rpcResult($id, ['tools' => tools()]);

        case 'tools/call':
            $name = $params['name'] ?? null;
            $args = is_array($params['arguments'] ?? null) ? $params['arguments'] : [];
            if ($name === 'get_company_profile') {
                return rpcResult($id, textResult(readDoc('index.md')));
            }
            if ($name === 'get_contact_details') {
                return rpcResult($id, textResult(CONTACT_TEXT));
            }
            if ($name === 'search_site') {
                return rpcResult($id, searchSite(is_string($args['query'] ?? null) ? $args['query'] : ''));
            }
            return rpcError($id, -32602, 'Unknown tool: ' . (is_scalar($name) ? (string) $name : ''));

        case 'resources/list':
            $list = [];
            foreach (docs() as $uri => [$file, $title, $mime]) {
                $list[] = ['uri' => $uri, 'name' => basename($file), 'title' => $title, 'mimeType' => $mime];
            }
            return rpcResult($id, ['resources' => $list]);

        case 'resources/read':
            $uri = is_string($params['uri'] ?? null) ? $params['uri'] : '';
            $all = docs();
            if (!isset($all[$uri])) {
                return rpcError($id, -32002, 'Resource not found: ' . $uri);
            }
            [$file, , $mime] = $all[$uri];
            return rpcResult($id, ['contents' => [['uri' => $uri, 'mimeType' => $mime, 'text' => readDoc($file)]]]);

        default:
            return rpcError($id, -32601, 'Method not found: ' . $msg['method']);
    }
}

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
if ($method === 'OPTIONS') {
    http_response_code(204);
    exit;
}
if ($method !== 'POST') {
    header('Allow: POST, OPTIONS');
    sendJson(405, rpcError(null, -32000, 'Method not allowed. POST JSON-RPC messages to this endpoint.'));
}

$body = json_decode((string) file_get_contents('php://input', false, null, 0, 102400), true);
if (!is_array($body)) {
    sendJson(400, rpcError(null, -32700, 'Parse error'));
}

if ($body !== [] && array_keys($body) === range(0, count($body) - 1)) {
    $responses = array_values(array_filter(array_map('handleMessage', $body)));
    if (!$responses) {
        http_response_code(202);
        exit;
    }
    sendJson(200, $responses);
}

$response = handleMessage($body);
if ($response === null) {
    http_response_code(202);
    exit;
}
sendJson(200, $response);
