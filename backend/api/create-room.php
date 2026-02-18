<?php
// Create Room Endpoint


if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    $response['message'] = 'Method not allowed';
    $response['status'] = 405;
    return;
}

$data = json_decode(file_get_contents("php://input"));

// Validate input
$errors = [];
if (empty($data->mask_name)) {
    $errors['mask_name'] = 'Mask name is required';
}
if (empty($data->room_password)) {
    $errors['room_password'] = 'Room password is required';
}

if (!empty($errors)) {
    $response['message'] = 'Validation failed';
    $response['status'] = 400;
    $response['errors'] = $errors;
    return;
}

// Sanitize inputs
$mask_name = Utils::sanitizeInput($data->mask_name);
$room_password = Utils::sanitizeInput($data->room_password);
$auto_daily_delete = isset($data->auto_daily_delete) ? (bool)$data->auto_daily_delete : false;
$device_info = $data->device_info ?? Utils::getDeviceInfo();

// Ensure device_info is a string, not an object
if (is_object($device_info)) {
    $device_info = json_encode($device_info);
} elseif (is_array($device_info)) {
    $device_info = json_encode($device_info);
}

// Generate UUIDs
$room_id = Utils::generateUUID();
$user_id = Utils::generateUUID();

// Create room
$room = new Room($db);
$room->id = $room_id;
$room->room_password = $room_password;
$room->auto_daily_delete = $auto_daily_delete;

if ($room->create()) {
    // Create user
    $user = new User($db);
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
        $response['status'] = 201;
        $response['message'] = 'Room created successfully';
        $response['data'] = [
            'room_id' => $room_id,
            'user_id' => $user_id,
            'token' => $token
        ];
        $response['errors'] = null;
    } else {
        $response['message'] = 'Failed to create user';
        $response['status'] = 500;
    }
} else {
    $response['message'] = 'Failed to create room';
    $response['status'] = 500;
}
?>