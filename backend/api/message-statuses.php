<?php
// Get Message Statuses Endpoint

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
if (empty($data->message_ids) || !is_array($data->message_ids)) {
    $errors['message_ids'] = 'Message IDs array is required';
}

if (!empty($errors)) {
    $response['message'] = 'Validation failed';
    $response['status'] = 400;
    $response['errors'] = $errors;
    return;
}

$message_ids = $data->message_ids;

// Get statuses for the messages
$message = new Message($db);
$statuses = $message->getStatuses($message_ids);

$response['success'] = true;
$response['status'] = 200;
$response['message'] = 'Message statuses retrieved successfully';
$response['data'] = [
    'statuses' => $statuses
];
$response['errors'] = null;
?>