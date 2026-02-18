<?php
// Room Members Endpoint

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

// Get all members in the room with their status
$user = new User($db);
$members = $user->getUsersWithStatusByRoom($room_id);

// Process members to add is_you flag and format timestamps
$processedMembers = [];
foreach ($members as $member) {
    $isYou = $member['id'] === $authenticatedUserId;
    
    // Calculate last seen time
    $lastSeenFormatted = '';
    if ($member['last_seen']) {
        $lastSeen = new DateTime($member['last_seen']);
        $now = new DateTime();
        $interval = $now->diff($lastSeen);
        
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
    }
    
    $processedMember = [
        'user_id' => $member['id'],
        'mask_name' => $member['mask_name'],
        'joined_at' => $member['created_at'],
        'device_info' => $member['device_info'] ? json_decode($member['device_info'], true) : null,
        'is_you' => $isYou,
        'is_online' => (bool)$member['is_online'],
        'last_seen_formatted' => $lastSeenFormatted,
        'last_seen_raw' => $member['last_seen']
    ];
    
    $processedMembers[] = $processedMember;
}

// Get total member count
$totalMembers = count($processedMembers);
$maxMembers = 2;

$response['success'] = true;
$response['status'] = 200;
$response['message'] = 'Room members fetched successfully';
$response['data'] = [
    'members' => $processedMembers,
    'total_members' => $totalMembers,
    'max_members' => $maxMembers
];
$response['errors'] = null;
?>