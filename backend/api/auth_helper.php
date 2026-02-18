<?php
// Authentication helper functions
require_once '../config/database.php';
require_once '../models/Utils.php';
require_once '../models/Auth.php';

function authenticateRequest() {
    global $db;
    
    $authHeader = $_SERVER['HTTP_AUTHORIZATION'] ?? '';
    
    if (empty($authHeader)) {
        if (function_exists('apache_request_headers')) {
            $headers = apache_request_headers();
            if (isset($headers['Authorization'])) {
                $authHeader = $headers['Authorization'];
            } elseif (isset($headers['authorization'])) {
                $authHeader = $headers['authorization'];
            }
        }
    }

    if (empty($authHeader)) {
        return null;
    }
    
    // Extract token from "Bearer {token}" format
    $parts = explode(' ', $authHeader);
    if (count($parts) !== 2 || $parts[0] !== 'Bearer') {
        return null;
    }
    
    $token = $parts[1];
    
    $auth = new Auth($db);
    $userId = $auth->validateToken($token);
    
    return $userId;
}
?>