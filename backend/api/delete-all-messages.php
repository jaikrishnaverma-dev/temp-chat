<?php
// Delete All Messages Endpoint


if ($_SERVER['REQUEST_METHOD'] !== 'DELETE') {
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

// Get room ID from URL
$room_id = $request[1] ?? null;

if (empty($room_id)) {
    $response['message'] = 'Room ID is required';
    $response['status'] = 400;
    return;
}

$room_id = Utils::sanitizeInput($room_id);

// Verify that the user belongs to the room
$user = new User($db);
$user_data = $user->getById($authenticatedUserId);

if (!$user_data || $user_data['room_id'] !== $room_id) {
    $response['message'] = 'Unauthorized to delete messages in this room';
    $response['status'] = 403;
    return;
}

// Delete all messages in the room
$message = new Message($db);

if ($message->deleteAllByRoom($room_id)) {
    $response['success'] = true;
    $response['status'] = 200;
    $response['message'] = 'All messages deleted successfully';
    $response['data'] = null;
    $response['errors'] = null;
} else {
    $response['message'] = 'Failed to delete messages';
    $response['status'] = 500;
}
?>