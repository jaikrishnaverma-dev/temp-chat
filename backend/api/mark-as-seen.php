<?php
// Mark Messages as Seen Endpoint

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
if (empty($data->message_ids) || !is_array($data->message_ids)) {
    $errors['message_ids'] = 'Message IDs array is required';
}

if (!empty($errors)) {
    $response['message'] = 'Validation failed';
    $response['status'] = 400;
    $response['errors'] = $errors;
    return;
}

$room_id = Utils::sanitizeInput($data->room_id);
$message_ids = $data->message_ids;

// Verify user belongs to the room
$stmt = $db->prepare("SELECT COUNT(*) FROM users WHERE id = :user_id AND room_id = :room_id");
$stmt->bindParam(':user_id', $authenticatedUserId);
$stmt->bindParam(':room_id', $room_id);
$stmt->execute();
$userInRoom = $stmt->fetchColumn();

if ($userInRoom == 0) {
    $response['message'] = 'Access denied';
    $response['status'] = 403;
    return;
}

// Mark messages as seen
$message = new Message($db);
$success = $message->markAsSeen($message_ids, $authenticatedUserId);

if ($success) {
    $response['success'] = true;
    $response['status'] = 200;
    $response['message'] = count($message_ids) . ' messages marked as seen';
    $response['data'] = [
        'count' => count($message_ids)
    ];
    $response['errors'] = null;
} else {
    $response['message'] = 'Failed to mark messages as seen';
    $response['status'] = 500;
}
?>