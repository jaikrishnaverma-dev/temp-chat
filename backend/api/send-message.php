<?php
// Send Message Endpoint


if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    $response['message'] = 'Method not allowed';
    $response['status'] = 405;
    return;
}

// Authenticate user
include 'auth_helper.php';
$authenticatedUserId = authenticateRequest();

if (!$authenticatedUserId) {
    $response['message'] = 'Unauthorized';
    $response['status'] = 401;
    return;
}

$data = json_decode(file_get_contents("php://input"));

// Validate input
$errors = [];
if (empty($data->room_id)) {
    $errors['room_id'] = 'Room ID is required';
}
if (empty($data->message_content)) {
    $errors['message_content'] = 'Message content is required';
}

if (!empty($errors)) {
    $response['message'] = 'Validation failed';
    $response['status'] = 400;
    $response['errors'] = $errors;
    return;
}

// Sanitize inputs
$room_id = Utils::sanitizeInput($data->room_id);
$message_type = !empty($data->message_type) ? Utils::sanitizeInput($data->message_type) : 'text';
$message_content = Utils::sanitizeInput($data->message_content);
$reply_to = !empty($data->reply_to) ? Utils::sanitizeInput($data->reply_to) : null;
$device_info = $data->device_info ?? Utils::getDeviceInfo();

// Ensure all values are strings, not objects
if (is_object($room_id)) {
    $room_id = json_encode($room_id);
} elseif (is_array($room_id)) {
    $room_id = json_encode($room_id);
}

if (is_object($message_type)) {
    $message_type = json_encode($message_type);
} elseif (is_array($message_type)) {
    $message_type = json_encode($message_type);
}

if (is_object($message_content)) {
    $message_content = json_encode($message_content);
} elseif (is_array($message_content)) {
    $message_content = json_encode($message_content);
}

if (is_object($reply_to) && $reply_to !== null) {
    $reply_to = json_encode($reply_to);
} elseif (is_array($reply_to) && $reply_to !== null) {
    $reply_to = json_encode($reply_to);
}

if (is_object($device_info)) {
    $device_info = json_encode($device_info);
} elseif (is_array($device_info)) {
    $device_info = json_encode($device_info);
}

// Validate message type
if (!in_array($message_type, ['text', 'image', 'video'])) {
    $response['message'] = 'Invalid message type';
    $response['status'] = 400;
    return;
}

// Validate reply_to if provided
if ($reply_to) {
    $message = new Message($db);
    $reply_message = $message->getById($reply_to);
    if (!$reply_message || $reply_message['room_id'] !== $room_id) {
        $response['message'] = 'Reply message not found in this room';
        $response['status'] = 400;
        return;
    }
}

// Rate limiting: Check if user sent a message in the last second
$lastMessageQuery = "SELECT created_at FROM messages WHERE user_id = :user_id ORDER BY created_at DESC LIMIT 1";
$lastMessageStmt = $db->prepare($lastMessageQuery);
$lastMessageStmt->bindParam(':user_id', $authenticatedUserId);
$lastMessageStmt->execute();
$lastMessage = $lastMessageStmt->fetch(PDO::FETCH_ASSOC);

// Rate limiting removed for better user experience
/*
if ($lastMessage && (time() - strtotime($lastMessage['created_at'])) < 1) {
    $response['message'] = 'Rate limit exceeded. Please wait before sending another message.';
    $response['status'] = 429;
    return;
}
*/

// Generate message ID and create message
$message_id = Utils::generateUUID();
$message = new Message($db);
$message->id = $message_id;
$message->room_id = $room_id;
$message->user_id = $authenticatedUserId; // Use authenticated user ID
$message->message_type = $message_type;
$message->message_content = $message_content;
$message->reply_to = $reply_to;
$message->device_info = $device_info;

if ($message->create()) {
    $response['success'] = true;
    $response['status'] = 201;
    $response['message'] = 'Message sent successfully';
    $response['data'] = [
        'message_id' => $message_id
    ];
    $response['errors'] = null;
} else {
    $response['message'] = 'Failed to send message';
    $response['status'] = 500;
}
?>