<?php
// Room Settings Endpoint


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

// Get room settings
$room = new Room($db);
$settings = $room->getSettings($room_id);

if ($settings) {
    // Get last message time
    $message = new Message($db);
    $last_message_time = $message->getLastMessageTime($room_id);

    // Check if auto daily delete is enabled and if it's time to delete
    if ($settings['auto_daily_delete'] && $last_message_time) {
        $last_message_timestamp = strtotime($last_message_time);
        $current_timestamp = time();
        
        // If more than 24 hours have passed since the last message
        if (($current_timestamp - $last_message_timestamp) > (24 * 60 * 60)) {
            // Delete all messages in the room
            $message->deleteAllByRoom($room_id);
            
            // Update the last message time to current time after deletion
            $last_message_time = date('Y-m-d H:i:s');
        }
    }

    $response['success'] = true;
    $response['status'] = 200;
    $response['message'] = 'Room settings fetched';
    $response['data'] = [
        'auto_daily_delete' => (bool)$settings['auto_daily_delete'],
        'last_message_time' => $last_message_time
    ];
    $response['errors'] = null;
} else {
    $response['message'] = 'Room not found';
    $response['status'] = 404;
}
?>