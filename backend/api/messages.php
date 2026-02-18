<?php
/**
 * Messages API Endpoint
 * Retrieves messages for a specific room
 */

// Ensure this endpoint is only accessible via GET requests
if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    $response['message'] = 'Method not allowed';
    $response['status'] = 405;
    return;
}

// Extract room ID from the request path
$room_id = $request[1] ?? null;

// Validate that room ID is provided
if (empty($room_id)) {
    $response['message'] = 'Room ID is required';
    $response['status'] = 400;
    return;
}

// Sanitize the room ID input
$room_id = Utils::sanitizeInput($room_id);

// Process pagination parameters
$limit = isset($_GET['limit']) ? (int)$_GET['limit'] : 50;
$offset = isset($_GET['offset']) ? (int)$_GET['offset'] : 0;

// Authenticate user to determine if messages are from current user
include 'auth_helper.php';
$authenticatedUserId = authenticateRequest();

if (!$authenticatedUserId) {
    $response['message'] = 'Unauthorized';
    $response['status'] = 401;
    return;
}

// Instantiate Message model and fetch messages for the room
$message_model = new Message($db);
$fetched_messages = $message_model->getByRoom($room_id, $limit, $offset);

// Process messages to add is_own_message flag and format timestamps
$processed_messages = [];
foreach ($fetched_messages as $message) {
    $isOwnMessage = $message['user_id'] === $authenticatedUserId;
    
    // Format timestamp based on age
    $createdAt = new DateTime($message['created_at']);
    $now = new DateTime();
    $interval = $now->diff($createdAt);
    
    $formatted_timestamp = '';
    if ($interval->days === 0) {
        // Today
        $formatted_timestamp = $createdAt->format('g:i A'); // 9:45 AM
    } elseif ($interval->days === 1) {
        // Yesterday
        $formatted_timestamp = 'Yesterday ' . $createdAt->format('g:i A');
    } elseif ($interval->days <= 7) {
        // This week
        $formatted_timestamp = $createdAt->format('D g:i A'); // Mon 9:45 AM
    } else {
        // Older
        $formatted_timestamp = $createdAt->format('M j, Y g:i A'); // Jan 15, 2025 9:45 AM
    }
    
    $processed_message = [
        'id' => $message['id'],
        'user_id' => $message['user_id'],
        'mask_name' => $message['mask_name'],
        'message_type' => $message['message_type'],
        'message_content' => $message['message_content'],
        'reply_to' => $message['reply_to'],
        'device_info' => $message['device_info'] ? json_decode($message['device_info'], true) : null,
        'created_at' => $message['created_at'],
        'formatted_timestamp' => $formatted_timestamp,
        'is_own_message' => $isOwnMessage,
        'status' => $message['status'] ?? 'sent'  // Default to 'sent' if not set
    ];
    
    // If this message is a reply, get the original message content for preview
    if ($message['reply_to']) {
        $reply_message = $message_model->getById($message['reply_to']);
        if ($reply_message && $reply_message['room_id'] === $room_id) {
            $processed_message['reply_preview'] = [
                'mask_name' => $reply_message['mask_name'] ?? 'Unknown',
                'message_content' => substr(strip_tags($reply_message['message_content']), 0, 50) . (strlen(strip_tags($reply_message['message_content'])) > 50 ? '...' : '')
            ];
        }
    }
    
    $processed_messages[] = $processed_message;
}

// Reorder messages to show oldest first (similar to WhatsApp)
$ordered_messages = array_reverse($processed_messages);

// Prepare successful response
$response['success'] = true;
$response['status'] = 200;
$response['message'] = 'Messages fetched successfully';
$response['data'] = [
    'messages' => $ordered_messages,
    'pagination' => [
        'limit' => $limit,
        'offset' => $offset,
        'has_more' => count($ordered_messages) === $limit
    ]
];
$response['errors'] = null;
?>