<?php
// Get User Status Endpoint

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    $response['message'] = 'Method not allowed';
    $response['status'] = 405;
    return;
}

// Get user ID from URL
$user_id = $request[1] ?? null;
$room_id = $request[2] ?? null;

if (empty($user_id)) {
    $response['message'] = 'User ID is required';
    $response['status'] = 400;
    return;
}

if (empty($room_id)) {
    $response['message'] = 'Room ID is required';
    $response['status'] = 400;
    return;
}

$user_id = Utils::sanitizeInput($user_id);
$room_id = Utils::sanitizeInput($room_id);

// Authenticate user
include 'auth_helper.php';
$authenticatedUserId = authenticateRequest();

if (!$authenticatedUserId) {
    $response['message'] = 'Unauthorized';
    $response['status'] = 401;
    return;
}

// Verify authenticated user belongs to the room
$stmt = $db->prepare("SELECT COUNT(*) FROM users WHERE id = :auth_user_id AND room_id = :room_id");
$stmt->bindParam(':auth_user_id', $authenticatedUserId);
$stmt->bindParam(':room_id', $room_id);
$stmt->execute();
$authUserInRoom = $stmt->fetchColumn();

if ($authUserInRoom == 0) {
    $response['message'] = 'Access denied';
    $response['status'] = 403;
    return;
}

// Verify the requested user belongs to the same room
$stmt = $db->prepare("SELECT COUNT(*) FROM users WHERE id = :user_id AND room_id = :room_id");
$stmt->bindParam(':user_id', $user_id);
$stmt->bindParam(':room_id', $room_id);
$stmt->execute();
$requestedUserInRoom = $stmt->fetchColumn();

if ($requestedUserInRoom == 0) {
    $response['message'] = 'User not in room';
    $response['status'] = 400;
    return;
}

// Get user status
$user = new User($db);
$status = $user->getUserStatus($user_id);

if ($status) {
    // Calculate last seen time
    $lastSeen = new DateTime($status['last_seen']);
    $now = new DateTime();
    $interval = $now->diff($lastSeen);
    
    $lastSeenFormatted = '';
    if ($interval->days === 0) {
        if ($interval->h === 0) {
            if ($interval->i === 0) {
                $lastSeenFormatted = 'Just now';
            } else {
                $lastSeenFormatted = $interval->i . ' mins ago';
            }
        } else {
            $lastSeenFormatted = $interval->h . ' hours ago';
        }
    } elseif ($interval->days === 1) {
        $lastSeenFormatted = 'Yesterday at ' . $lastSeen->format('g:i A');
    } else {
        $lastSeenFormatted = $lastSeen->format('M j, Y \a\t g:i A');
    }
    
    $response['success'] = true;
    $response['status'] = 200;
    $response['message'] = 'User status retrieved successfully';
    $response['data'] = [
        'is_online' => (bool)$status['is_online'],
        'last_seen_formatted' => $lastSeenFormatted,
        'last_seen_raw' => $status['last_seen']
    ];
    $response['errors'] = null;
} else {
    $response['message'] = 'User not found';
    $response['status'] = 404;
}
?>