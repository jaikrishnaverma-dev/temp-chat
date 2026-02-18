<?php
// Validate Invite Token Endpoint

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    $response['message'] = 'Method not allowed';
    $response['status'] = 405;
    return;
}

$data = json_decode(file_get_contents("php://input"));

// Validate input
$errors = [];
if (empty($data->room_id)) {
    $errors['room_id'] = 'Room ID is required';
}
if (empty($data->encrypted_password)) {
    $errors['encrypted_password'] = 'Encrypted password is required';
}

if (!empty($errors)) {
    $response['message'] = 'Validation failed';
    $response['status'] = 400;
    $response['errors'] = $errors;
    return;
}

$room_id = Utils::sanitizeInput($data->room_id);
$encrypted_password = Utils::sanitizeInput($data->encrypted_password);

// Decrypt the password
$decrypted_password = base64_decode($encrypted_password);

if ($decrypted_password === false) {
    $response['message'] = 'Invalid encrypted password';
    $response['status'] = 400;
    return;
}

// Check if room exists
$room = new Room($db);
$stmt = $db->prepare("SELECT room_password FROM rooms WHERE id = :room_id");
$stmt->bindParam(':room_id', $room_id);
$stmt->execute();
$roomData = $stmt->fetch(PDO::FETCH_ASSOC);

if (!$roomData) {
    $response['message'] = 'Room not found';
    $response['status'] = 404;
    return;
}

// Verify password matches
if (!password_verify($decrypted_password, $roomData['room_password'])) {
    $response['message'] = 'Invalid password';
    $response['status'] = 401;
    return;
}

// Check if room already has 2 users
$stmt = $db->prepare("SELECT COUNT(*) FROM users WHERE room_id = :room_id");
$stmt->bindParam(':room_id', $room_id);
$stmt->execute();
$userCount = $stmt->fetchColumn();

if ($userCount >= 2) {
    $response['message'] = 'Room is already full';
    $response['status'] = 400;
    return;
}

$response['success'] = true;
$response['status'] = 200;
$response['message'] = 'Invite token is valid';
$response['data'] = [
    'room_id' => $room_id,
    'room_available' => true,
    'current_users' => $userCount,
    'max_users' => 2
];
$response['errors'] = null;
?>