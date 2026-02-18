<?php
// Join Room Endpoint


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
if (empty($data->room_password)) {
    $errors['room_password'] = 'Room password is required';
}
if (empty($data->mask_name)) {
    $errors['mask_name'] = 'Mask name is required';
}

if (!empty($errors)) {
    $response['message'] = 'Validation failed';
    $response['status'] = 400;
    $response['errors'] = $errors;
    return;
}

// Sanitize inputs
$room_id = Utils::sanitizeInput($data->room_id);
$room_password = Utils::sanitizeInput($data->room_password);
$mask_name = Utils::sanitizeInput($data->mask_name);
$device_info = $data->device_info ?? Utils::getDeviceInfo();

// Validate room password
$room = new Room($db);
if (!$room->validatePassword($room_id, $room_password)) {
    $response['message'] = 'Invalid room password';
    $response['status'] = 401;
    return;
}

// Check if room is full
if ($room->isRoomFull($room_id)) {
    $response['message'] = 'Room is full';
    $response['status'] = 409;
    return;
}

// Check if user with same mask name already exists in room
$user = new User($db);
$existingUser = $user->getByRoomAndName($room_id, $mask_name);
if ($existingUser) {
    $response['message'] = 'Mask name already taken in this room';
    $response['status'] = 409;
    return;
}

// Generate user ID and create user
$user_id = Utils::generateUUID();
$user->id = $user_id;
$user->room_id = $room_id;
$user->mask_name = $mask_name;
$user->device_info = $device_info;

if ($user->create()) {
    // Generate authentication token
    $auth = new Auth($db);
    $token = $auth->generateToken($user_id);
    
    if (!$token) {
        $response['message'] = 'Failed to generate authentication token';
        $response['status'] = 500;
        return;
    }
    
    $response['success'] = true;
    $response['status'] = 200;
    $response['message'] = 'Joined room successfully';
    $response['data'] = [
        'user_id' => $user_id,
        'token' => $token
    ];
    $response['errors'] = null;
} else {
    $response['message'] = 'Failed to join room';
    $response['status'] = 500;
}
?>