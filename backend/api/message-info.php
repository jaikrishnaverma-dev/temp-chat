<?php
// Message Info Endpoint

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    $response['message'] = 'Method not allowed';
    $response['status'] = 405;
    return;
}

// Get message ID from URL
$message_id = $request[1] ?? null;

if (empty($message_id)) {
    $response['message'] = 'Message ID is required';
    $response['status'] = 400;
    return;
}

$message_id = Utils::sanitizeInput($message_id);

// Authenticate user
include 'auth_helper.php';
$authenticatedUserId = authenticateRequest();

if (!$authenticatedUserId) {
    $response['message'] = 'Unauthorized';
    $response['status'] = 401;
    return;
}

// Verify user belongs to the room of this message
$stmt = $db->prepare("SELECT m.room_id FROM messages m JOIN users u ON m.room_id = u.room_id WHERE m.id = :message_id AND u.id = :user_id");
$stmt->bindParam(':message_id', $message_id);
$stmt->bindParam(':user_id', $authenticatedUserId);
$stmt->execute();
$messageData = $stmt->fetch(PDO::FETCH_ASSOC);

if (!$messageData) {
    $response['message'] = 'Access denied';
    $response['status'] = 403;
    return;
}

// Get message info
$message = new Message($db);
$info = $message->getMessageInfo($message_id);

if (!$info) {
    $response['message'] = 'Message not found';
    $response['status'] = 404;
    return;
}

// Get user details for the "Read By" section
$readByDetails = [];
if (!empty($info['seen_by'])) {
    foreach ($info['seen_by'] as $seenEntry) {
        $userId = $seenEntry['user_id'];
        $seenAt = $seenEntry['seen_at'];
        
        // Get user's mask name
        $userStmt = $db->prepare("SELECT mask_name FROM users WHERE id = :user_id");
        $userStmt->bindParam(':user_id', $userId);
        $userStmt->execute();
        $userData = $userStmt->fetch(PDO::FETCH_ASSOC);
        
        if ($userData) {
            $readByDetails[] = [
                'user_id' => $userId,
                'mask_name' => $userData['mask_name'],
                'seen_at' => $seenAt
            ];
        }
    }
}

// Format the response
$formattedInfo = [
    'message_id' => $info['id'],
    'sent_at' => $info['created_at'],
    'status' => $info['status'],
    'read_by' => $readByDetails
];

$response['success'] = true;
$response['status'] = 200;
$response['message'] = 'Message info retrieved successfully';
$response['data'] = $formattedInfo;
$response['errors'] = null;
?>