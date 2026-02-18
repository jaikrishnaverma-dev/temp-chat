<?php
// Partner Status Endpoint

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    $response['message'] = 'Method not allowed';
    $response['status'] = 405;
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

// Authenticate user
include 'auth_helper.php';
$authenticatedUserId = authenticateRequest();

if (!$authenticatedUserId) {
    $response['message'] = 'Unauthorized';
    $response['status'] = 401;
    return;
}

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

// Get the other user in the room (partner)
$stmt = $db->prepare("SELECT id, mask_name, is_online, last_seen FROM users WHERE room_id = :room_id AND id != :user_id ORDER BY created_at ASC LIMIT 1");
$stmt->bindParam(':room_id', $room_id);
$stmt->bindParam(':user_id', $authenticatedUserId);
$stmt->execute();
$partner = $stmt->fetch(PDO::FETCH_ASSOC);

if (!$partner) {
    // No partner yet
    $response['success'] = true;
    $response['status'] = 200;
    $response['message'] = 'No partner in room yet';
    $response['data'] = [
        'partner_exists' => false,
        'partner_id' => null,
        'mask_name' => null,
        'is_online' => false,
        'last_seen' => null,
        'is_typing' => false
    ];
    $response['errors'] = null;
} else {
    // Check if partner is typing (within last 3 seconds)
    $user = new User($db);
    $isTyping = $user->isUserTyping($partner['id']);
    
    $response['success'] = true;
    $response['status'] = 200;
    $response['message'] = 'Partner status retrieved successfully';
    $response['data'] = [
        'partner_exists' => true,
        'partner_id' => $partner['id'],
        'mask_name' => $partner['mask_name'],
        'is_online' => (bool)$partner['is_online'],
        'last_seen' => $partner['last_seen'],
        'is_typing' => $isTyping
    ];
    $response['errors'] = null;
}
?>