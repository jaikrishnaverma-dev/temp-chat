<?php
// Typing Status Endpoint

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
if (!isset($data->is_typing)) {
    $errors['is_typing'] = 'is_typing is required';
}

if (!empty($errors)) {
    $response['message'] = 'Validation failed';
    $response['status'] = 400;
    $response['errors'] = $errors;
    return;
}

$room_id = Utils::sanitizeInput($data->room_id);
$is_typing = (bool)$data->is_typing;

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

// Update user's typing status
$user = new User($db);

if ($is_typing) {
    $user->updateTypingStatus($authenticatedUserId);
}

$response['success'] = true;
$response['status'] = 200;
$response['message'] = 'Typing status updated successfully';
$response['data'] = [
    'is_typing' => $is_typing
];
$response['errors'] = null;
?>