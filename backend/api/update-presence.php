<?php
// Update Presence Endpoint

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
if (!isset($data->status)) {
    $errors['status'] = 'Status is required';
}

if (!empty($errors)) {
    $response['message'] = 'Validation failed';
    $response['status'] = 400;
    $response['errors'] = $errors;
    return;
}

$room_id = Utils::sanitizeInput($data->room_id);
$status = $data->status === 'online' ? 1 : 0; // Convert to boolean for database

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

// Update user presence
$user = new User($db);
$success = $user->updatePresence($authenticatedUserId, $status);

if ($success) {
    $response['success'] = true;
    $response['status'] = 200;
    $response['message'] = 'Presence updated successfully';
    $response['data'] = [
        'status' => $data->status,
        'user_id' => $authenticatedUserId
    ];
    $response['errors'] = null;
} else {
    $response['message'] = 'Failed to update presence';
    $response['status'] = 500;
}
?>