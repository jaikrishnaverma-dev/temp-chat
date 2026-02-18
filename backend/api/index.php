<?php
// API Router


// Enable CORS for local development
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: POST, GET, PUT, DELETE, OPTIONS");
header("Access-Control-Max-Age: 3600");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

// Handle preflight requests
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

require_once '../config/database.php';
require_once '../models/Utils.php';
require_once '../models/Room.php';
require_once '../models/User.php';
require_once '../models/Message.php';
require_once '../models/Auth.php';

$database = new Database();
$db = $database->getConnection();

// Get request method and URI
$method = $_SERVER['REQUEST_METHOD'];
$path_info = $_SERVER['PATH_INFO'] ?? '/';
$request = explode('/', trim($path_info, '/'));
$endpoint = $request[0] ?? '';

// Initialize response
$response = [
    'success' => false,
    'status' => 400,
    'message' => 'Invalid endpoint',
    'data' => null,
    'errors' => null
];

try {
    switch ($method) {
        case 'POST':
            switch ($endpoint) {
                case 'create-room':
                    include 'create-room.php';
                    break;
                case 'join-room':
                    include 'join-room.php';
                    break;
                case 'send-message':
                    include 'send-message.php';
                    break;
                case 'upload':
                    include 'upload.php';
                    break;
                case 'generate-invite-link':
                    include 'generate-invite-link.php';
                    break;
                case 'validate-invite-token':
                    include 'validate-invite-token.php';
                    break;
                case 'mark-as-seen':
                    include 'mark-as-seen.php';
                    break;
                case 'message-statuses':
                    include 'message-statuses.php';
                    break;
                case 'update-presence':
                    include 'update-presence.php';
                    break;
                case 'typing-status':
                    include 'typing-status.php';
                    break;
                default:
                    $response['message'] = 'Invalid POST endpoint';
                    break;
            }
            break;
            
        case 'GET':
            switch ($endpoint) {
                case 'room-settings':
                    include 'room-settings.php';
                    break;
                case 'messages':
                    include 'messages.php';
                    break;
                case 'room-members':
                    include 'room-members.php';
                    break;
                case 'message-info':
                    include 'message-info.php';
                    break;
                case 'user-status':
                    include 'user-status.php';
                    break;
                case 'partner-status':
                    include 'partner-status.php';
                    break;
                default:
                    $response['message'] = 'Invalid GET endpoint';
                    break;
            }
            break;
            
        case 'DELETE':
            switch ($endpoint) {
                case 'delete-message':
                    include 'delete-message.php';
                    break;
                case 'delete-all-messages':
                    include 'delete-all-messages.php';
                    break;
                default:
                    $response['message'] = 'Invalid DELETE endpoint';
                    break;
            }
            break;
            
        default:
            $response['message'] = 'Method not allowed';
            $response['status'] = 405;
            break;
    }
} catch (Exception $e) {
    $response['message'] = 'Server error occurred';
    $response['status'] = 500;
    error_log($e->getMessage());
}

// Send response
http_response_code($response['status']);
echo json_encode($response);
?>