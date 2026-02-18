<?php
// Delete Message Endpoint


if ($_SERVER['REQUEST_METHOD'] !== 'DELETE') {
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

// Get message ID from URL
$message_id = $request[1] ?? null;

if (empty($message_id)) {
    $response['message'] = 'Message ID is required';
    $response['status'] = 400;
    return;
}

$message_id = Utils::sanitizeInput($message_id);

// Verify that the message belongs to the user
$message = new Message($db);
$msg = $message->getById($message_id);

if (!$msg) {
    $response['message'] = 'Message not found';
    $response['status'] = 404;
    return;
}

if ($msg['user_id'] !== $authenticatedUserId) {
    $response['message'] = 'Unauthorized to delete this message';
    $response['status'] = 403;
    return;
}

// Delete the message (soft delete)
if ($message->delete($message_id, $authenticatedUserId)) {
    $response['success'] = true;
    $response['status'] = 200;
    $response['message'] = 'Message deleted successfully';
    $response['data'] = null;
    $response['errors'] = null;
} else {
    $response['message'] = 'Failed to delete message';
    $response['status'] = 500;
}
?>