<?php
// Authentication Class
class Auth {
    private $conn;
    private $table_name = "tokens"; // We'll need to create this table
    
    public function __construct($db) {
        $this->conn = $db;
    }
    
    // Generate and store token
    public function generateToken($userId) {
        $token = bin2hex(random_bytes(32)); // 64 character hex token
        $expiresAt = date('Y-m-d H:i:s', strtotime('+1 day')); // Token expires in 1 day
        
        $query = "INSERT INTO " . $this->table_name . " (token, user_id, expires_at) VALUES (:token, :user_id, :expires_at)";
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(':token', $token);
        $stmt->bindParam(':user_id', $userId);
        $stmt->bindParam(':expires_at', $expiresAt);
        
        if ($stmt->execute()) {
            return $token;
        }
        return false;
    }
    
    // Validate token
    public function validateToken($token) {
        $query = "SELECT user_id, expires_at FROM " . $this->table_name . " WHERE token = :token";
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(':token', $token);
        $stmt->execute();
        
        if ($stmt->rowCount() > 0) {
            $row = $stmt->fetch(PDO::FETCH_ASSOC);
            
            // Check if token is expired
            if (strtotime($row['expires_at']) < time()) {
                // Delete expired token
                $this->deleteToken($token);
                return false;
            }
            
            return $row['user_id'];
        }
        
        return false;
    }
    
    // Delete token (on logout or expiration)
    public function deleteToken($token) {
        $query = "DELETE FROM " . $this->table_name . " WHERE token = :token";
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(':token', $token);
        $stmt->execute();
    }
    
    // Clean expired tokens
    public function cleanExpiredTokens() {
        $now = date('Y-m-d H:i:s');
        $query = "DELETE FROM " . $this->table_name . " WHERE expires_at < :now";
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(':now', $now);
        $stmt->execute();
    }
}
?>