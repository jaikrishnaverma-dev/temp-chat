<?php
// User Model
class User {
    private $conn;
    private $table_name = "users";

    public $id;
    public $room_id;
    public $mask_name;
    public $device_info;
    public $created_at;
    public $is_online;
    public $last_seen;
    public $last_typing_at;

    public function __construct($db) {
        $this->conn = $db;
    }

    // Create a new user
    public function create() {
        $query = "INSERT INTO " . $this->table_name . "
                  SET id=:id, room_id=:room_id, mask_name=:mask_name, device_info=:device_info";

        $stmt = $this->conn->prepare($query);

        // Convert objects to strings if necessary
        $id = is_object($this->id) ? json_encode($this->id) : $this->id;
        $room_id = is_object($this->room_id) ? json_encode($this->room_id) : $this->room_id;
        $mask_name = is_object($this->mask_name) ? json_encode($this->mask_name) : $this->mask_name;
        $device_info = is_object($this->device_info) ? json_encode($this->device_info) : $this->device_info;

        $stmt->bindParam(":id", $id);
        $stmt->bindParam(":room_id", $room_id);
        $stmt->bindParam(":mask_name", $mask_name);
        $stmt->bindParam(":device_info", $device_info);

        if($stmt->execute()) {
            return true;
        }
        return false;
    }

    // Get user by ID
    public function getById($userId) {
        $query = "SELECT id, room_id, mask_name FROM " . $this->table_name . " WHERE id = :user_id LIMIT 1";
        $stmt = $this->conn->prepare($query);
        $userId = is_object($userId) ? json_encode($userId) : $userId;
        $stmt->bindParam(":user_id", $userId);
        $stmt->execute();

        if ($stmt->rowCount() > 0) {
            return $stmt->fetch(PDO::FETCH_ASSOC);
        }
        return false;
    }

    // Get user by room ID and mask name (for joining)
    public function getByRoomAndName($roomId, $maskName) {
        $query = "SELECT id, room_id, mask_name FROM " . $this->table_name . " WHERE room_id = :room_id AND mask_name = :mask_name LIMIT 1";
        $stmt = $this->conn->prepare($query);
        $roomId = is_object($roomId) ? json_encode($roomId) : $roomId;
        $maskName = is_object($maskName) ? json_encode($maskName) : $maskName;
        $stmt->bindParam(":room_id", $roomId);
        $stmt->bindParam(":mask_name", $maskName);
        $stmt->execute();

        if ($stmt->rowCount() > 0) {
            return $stmt->fetch(PDO::FETCH_ASSOC);
        }
        return false;
    }

    // Get all users in a room
    public function getUsersByRoom($roomId) {
        $query = "SELECT id, mask_name FROM " . $this->table_name . " WHERE room_id = :room_id";
        $stmt = $this->conn->prepare($query);
        $roomId = is_object($roomId) ? json_encode($roomId) : $roomId;
        $stmt->bindParam(":room_id", $roomId);
        $stmt->execute();

        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }
    
    // Update user presence status
    public function updatePresence($userId, $isOnline) {
        $query = "UPDATE " . $this->table_name . " SET is_online = :is_online, last_seen = NOW() WHERE id = :user_id";
        $stmt = $this->conn->prepare($query);
        
        $userId = is_object($userId) ? json_encode($userId) : $userId;
        $isOnline = is_object($isOnline) ? json_encode($isOnline) : $isOnline;
        
        $stmt->bindParam(":user_id", $userId);
        $stmt->bindParam(":is_online", $isOnline);
        
        return $stmt->execute();
    }
    
    // Get user status (online/offline/last seen)
    public function getUserStatus($userId) {
        $query = "SELECT id, mask_name, is_online, last_seen FROM " . $this->table_name . " WHERE id = :user_id";
        $stmt = $this->conn->prepare($query);
        
        $userId = is_object($userId) ? json_encode($userId) : $userId;
        $stmt->bindParam(":user_id", $userId);
        $stmt->execute();
        
        return $stmt->fetch(PDO::FETCH_ASSOC);
    }
    
    // Get all users in a room with their status
    public function getUsersWithStatusByRoom($roomId) {
        $query = "SELECT id, mask_name, is_online, last_seen FROM " . $this->table_name . " WHERE room_id = :room_id ORDER BY created_at ASC";
        $stmt = $this->conn->prepare($query);
        $roomId = is_object($roomId) ? json_encode($roomId) : $roomId;
        $stmt->bindParam(":room_id", $roomId);
        $stmt->execute();

        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }
    
    // Mark users as offline if they haven't been seen for more than 60 seconds
    public function markInactiveUsersOffline() {
        $query = "UPDATE " . $this->table_name . " SET is_online = 0 WHERE is_online = 1 AND last_seen < DATE_SUB(NOW(), INTERVAL 60 SECOND)";
        $stmt = $this->conn->prepare($query);
        return $stmt->execute();
    }
    
    // Update user typing status
    public function updateTypingStatus($userId) {
        $query = "UPDATE " . $this->table_name . " SET last_typing_at = NOW() WHERE id = :user_id";
        $stmt = $this->conn->prepare($query);
        
        $userId = is_object($userId) ? json_encode($userId) : $userId;
        $stmt->bindParam(":user_id", $userId);
        
        return $stmt->execute();
    }
    
    // Check if user is currently typing (within last 3 seconds)
    public function isUserTyping($userId) {
        $query = "SELECT last_typing_at FROM " . $this->table_name . " WHERE id = :user_id AND last_typing_at > DATE_SUB(NOW(), INTERVAL 3 SECOND)";
        $stmt = $this->conn->prepare($query);
        
        $userId = is_object($userId) ? json_encode($userId) : $userId;
        $stmt->bindParam(":user_id", $userId);
        $stmt->execute();
        
        return $stmt->fetch(PDO::FETCH_ASSOC) !== false;
    }
}
?>