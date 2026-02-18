<?php
// Generate Invite Link Endpoint

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    $response['message'] = 'Method not allowed';
    $response['status'] = 405;
    return;
}

// Get room ID from URL
$room_id = $request[1] ?? null;

// Get password from request body
$data = json_decode(file_get_contents("php://input"));
$room_password = $data->room_password ?? null;

if (empty($room_id)) {
    $response['message'] = 'Room ID is required';
    $response['status'] = 400;
    return;
}

if (empty($room_password)) {
    $response['message'] = 'Room password is required to generate invite link';
    $response['status'] = 400;
    return;
}

$room_id = Utils::sanitizeInput($room_id);
$room_password = Utils::sanitizeInput($room_password);

// Authenticate user to ensure they belong to this room
include 'auth_helper.php';
$authenticatedUserId = authenticateRequest();

if (!$authenticatedUserId) {
    $response['message'] = 'Unauthorized';
    $response['status'] = 401;
    return;
}

// Verify user belongs to the room
$room = new Room($db);
$user = new User($db);

// Check if user belongs to the room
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

// Verify room exists
$stmt = $db->prepare("SELECT id FROM rooms WHERE id = :room_id");
$stmt->bindParam(':room_id', $room_id);
$stmt->execute();
$roomExists = $stmt->fetchColumn();

if (!$roomExists) {
    $response['message'] = 'Room not found';
    $response['status'] = 404;
    return;
}

// Get current user count in room
$stmt = $db->prepare("SELECT COUNT(*) FROM users WHERE room_id = :room_id");
$stmt->bindParam(':room_id', $room_id);
$stmt->execute();
$userCount = $stmt->fetchColumn();

if ($userCount >= 2) {
    $response['message'] = 'Room is already full';
    $response['status'] = 400;
    return;
}

// Encrypt the plain text password for the invite link
$encryptedPassword = base64_encode($room_password);

// Generate the invite link
$baseUrl = (isset($_SERVER['HTTPS']) && $_SERVER['HTTPS'] === 'on' ? "https" : "http") . "://$_SERVER[HTTP_HOST]";
$inviteLink = $baseUrl . "/join?room=" . urlencode($room_id) . "&pwd=" . urlencode($encryptedPassword);

$response['success'] = true;
$response['status'] = 200;
$response['message'] = 'Invite link generated successfully';
$response['data'] = [
    'invite_link' => $inviteLink,
    'encrypted_password' => $encryptedPassword
];
$response['errors'] = null;
?>