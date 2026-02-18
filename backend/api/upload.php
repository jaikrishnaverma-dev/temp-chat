<?php
// Upload File Endpoint


if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    $response['message'] = 'Method not allowed';
    $response['status'] = 405;
    return;
}

// Check if file was uploaded
if (!isset($_FILES['file'])) {
    $response['message'] = 'No file uploaded';
    $response['status'] = 400;
    return;
}

$file = $_FILES['file'];
$room_id = $_POST['room_id'] ?? null;

if (empty($room_id)) {
    $response['message'] = 'Room ID is required';
    $response['status'] = 400;
    return;
}

// Validate file
$validation = Utils::validateFileUpload($file);

if (!$validation['valid']) {
    $response['message'] = $validation['message'];
    $response['status'] = 400;
    return;
}

// Create uploads directory if it doesn't exist
// Storing uploads inside backend/uploads/
$uploadDir = '../uploads/' . $room_id . '/';
if (!file_exists($uploadDir)) {
    if (!mkdir($uploadDir, 0777, true)) {
        $error = error_get_last();
        $response['message'] = 'Failed to create upload directory: ' . ($error['message'] ?? 'Unknown error');
        $response['status'] = 500;
        return;
    }
}

// Generate unique filename
$extension = pathinfo($file['name'], PATHINFO_EXTENSION);
$filename = Utils::generateUUID() . '.' . $extension;
$filePath = $uploadDir . $filename;

// Move uploaded file
if (move_uploaded_file($file['tmp_name'], $filePath)) {
    // Determine base URL dynamically
    // SCRIPT_NAME is something like /couples-chat-app/backend/api/upload.php
    $scriptPath = $_SERVER['SCRIPT_NAME'];
    $apiDir = dirname($scriptPath); // /couples-chat-app/backend/api
    $backendDir = dirname($apiDir); // /couples-chat-app/backend
    
    // URL should be /couples-chat-app/backend/uploads/room_id/filename
    // Ensure we don't double slash if root
    if ($backendDir === '/' || $backendDir === '\\') $backendDir = '';
    
    $fileUrl = $backendDir . '/uploads/' . $room_id . '/' . $filename;

    $response['success'] = true;
    $response['status'] = 201;
    $response['message'] = 'File uploaded successfully';
    $response['data'] = [
        'file_url' => $fileUrl
    ];
    $response['errors'] = null;
} else {
    $error = error_get_last();
    $response['message'] = 'Failed to move uploaded file: ' . ($error['message'] ?? 'Check permissions');
    $response['status'] = 500;
}
?>