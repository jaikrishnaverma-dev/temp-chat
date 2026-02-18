<?php
// Utility Class
class Utils {
    // Generate UUID v4
    public static function generateUUID() {
        return sprintf('%04x%04x-%04x-%04x-%04x-%04x%04x%04x',
            mt_rand(0, 0xffff), mt_rand(0, 0xffff),
            mt_rand(0, 0xffff),
            mt_rand(0, 0x0fff) | 0x4000,
            mt_rand(0, 0x3fff) | 0x8000,
            mt_rand(0, 0xffff), mt_rand(0, 0xffff), mt_rand(0, 0xffff)
        );
    }

    // Generate secure token
    public static function generateToken() {
        return bin2hex(random_bytes(32));
    }

    // Get device info from request
    public static function getDeviceInfo() {
        $userAgent = $_SERVER['HTTP_USER_AGENT'] ?? '';
        $deviceType = (preg_match('/mobile|android|iphone|ipad/i', $userAgent)) ? 'mobile' : 'desktop';
        
        return json_encode([
            'device_type' => $deviceType,
            'browser' => self::getBrowser($userAgent),
            'os' => self::getOS($userAgent),
            'ip' => $_SERVER['REMOTE_ADDR'] ?? ''
        ]);
    }

    private static function getBrowser($userAgent) {
        if (strpos($userAgent, 'Chrome') !== false) return 'Chrome';
        if (strpos($userAgent, 'Firefox') !== false) return 'Firefox';
        if (strpos($userAgent, 'Safari') !== false) return 'Safari';
        if (strpos($userAgent, 'Edge') !== false) return 'Edge';
        return 'Unknown';
    }

    private static function getOS($userAgent) {
        if (preg_match('/windows|win32/i', $userAgent)) return 'Windows';
        if (preg_match('/macintosh|mac os x/i', $userAgent)) return 'MacOS';
        if (preg_match('/linux/i', $userAgent)) return 'Linux';
        if (preg_match('/android/i', $userAgent)) return 'Android';
        if (preg_match('/iphone|ipad|ios/i', $userAgent)) return 'iOS';
        return 'Unknown';
    }

    // Validate file upload
    public static function validateFileUpload($file) {
        $allowedTypes = [
            'image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp',
            'video/mp4', 'video/webm', 'video/quicktime', 'video/x-msvideo', 'video/avi'
        ];
        $maxSize = 30 * 1024 * 1024; // 30MB
        
        if ($file['error'] !== UPLOAD_ERR_OK) {
            return ['valid' => false, 'message' => 'File upload error code: ' . $file['error']];
        }
        
        if ($file['size'] > $maxSize) {
            return ['valid' => false, 'message' => 'File too large (max 30MB)'];
        }
        
        $finfo = finfo_open(FILEINFO_MIME_TYPE);
        $mimeType = finfo_file($finfo, $file['tmp_name']);
        finfo_close($finfo);
        
        if (!in_array($mimeType, $allowedTypes)) {
            return ['valid' => false, 'message' => 'Invalid file type'];
        }
        
        return ['valid' => true, 'mimeType' => $mimeType];
    }

    // Sanitize input
    public static function sanitizeInput($input) {
        return htmlspecialchars(strip_tags(trim($input)), ENT_QUOTES, 'UTF-8');
    }
}
?>