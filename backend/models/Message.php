<?php
// Message Model
class Message {
    private $conn;
    private $table_name = "messages";

    public $id;
    public $room_id;
    public $user_id;
    public $message_type;
    public $message_content;
    public $reply_to;
    public $device_info;
    public $deleted_by;
    public $created_at;
    public $status;
    public $seen_at;
    public $seen_by;

    public function __construct($db) {
        $this->conn = $db;
    }

    // Create a new message
    public function create() {
        $query = "INSERT INTO " . $this->table_name . "
                  SET id=:id, room_id=:room_id, user_id=:user_id,
                      message_type=:message_type, message_content=:message_content,
                      reply_to=:reply_to, device_info=:device_info, status=:status";

        $stmt = $this->conn->prepare($query);

        // Convert objects to strings if necessary
        $id = is_object($this->id) ? json_encode($this->id) : $this->id;
        $room_id = is_object($this->room_id) ? json_encode($this->room_id) : $this->room_id;
        $user_id = is_object($this->user_id) ? json_encode($this->user_id) : $this->user_id;
        $message_type = is_object($this->message_type) ? json_encode($this->message_type) : $this->message_type;
        $message_content = is_object($this->message_content) ? json_encode($this->message_content) : $this->message_content;
        $reply_to = is_object($this->reply_to) ? json_encode($this->reply_to) : $this->reply_to;
        $device_info = is_object($this->device_info) ? json_encode($this->device_info) : $this->device_info;
        $status = is_object($this->status) ? json_encode($this->status) : ($this->status ?: 'sent'); // Default to 'sent'

        $stmt->bindParam(":id", $id);
        $stmt->bindParam(":room_id", $room_id);
        $stmt->bindParam(":user_id", $user_id);
        $stmt->bindParam(":message_type", $message_type);
        $stmt->bindParam(":message_content", $message_content);
        $stmt->bindParam(":reply_to", $reply_to);
        $stmt->bindParam(":device_info", $device_info);
        $stmt->bindParam(":status", $status);

        if($stmt->execute()) {
            return true;
        }
        return false;
    }

    // Get messages by room ID
    public function getByRoom($roomId, $limit = 50, $offset = 0) {
        $query = "SELECT m.id, m.user_id, m.message_type, m.message_content,
                         m.reply_to, m.device_info, m.created_at, u.mask_name
                  FROM " . $this->table_name . " m
                  LEFT JOIN users u ON m.user_id = u.id
                  WHERE m.room_id = :room_id
                  AND m.deleted_by IS NULL
                  ORDER BY m.created_at DESC
                  LIMIT :limit OFFSET :offset";

        $stmt = $this->conn->prepare($query);
        $roomId = is_object($roomId) ? json_encode($roomId) : $roomId;
        $stmt->bindParam(":room_id", $roomId);
        $stmt->bindParam(":limit", $limit, PDO::PARAM_INT);
        $stmt->bindParam(":offset", $offset, PDO::PARAM_INT);
        $stmt->execute();

        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    // Get message by ID with user info
    public function getById($messageId) {
        $query = "SELECT m.*, u.mask_name 
                  FROM " . $this->table_name . " m
                  LEFT JOIN users u ON m.user_id = u.id
                  WHERE m.id = :message_id LIMIT 1";
                  
        $stmt = $this->conn->prepare($query);
        $messageId = is_object($messageId) ? json_encode($messageId) : $messageId;
        $stmt->bindParam(":message_id", $messageId);
        $stmt->execute();

        if ($stmt->rowCount() > 0) {
            return $stmt->fetch(PDO::FETCH_ASSOC);
        }
        return false;
    }

    // Delete a message (soft delete)
    public function delete($messageId, $userId) {
        $query = "UPDATE " . $this->table_name . "
                  SET deleted_by = :user_id
                  WHERE id = :message_id AND user_id = :user_id";

        $stmt = $this->conn->prepare($query);
        $messageId = is_object($messageId) ? json_encode($messageId) : $messageId;
        $userId = is_object($userId) ? json_encode($userId) : $userId;
        $stmt->bindParam(":message_id", $messageId);
        $stmt->bindParam(":user_id", $userId);

        if($stmt->execute() && $stmt->rowCount() > 0) {
            return true;
        }
        return false;
    }

    // Delete all messages in a room
    public function deleteAllByRoom($roomId) {
        $query = "DELETE FROM " . $this->table_name . " WHERE room_id = :room_id";

        $stmt = $this->conn->prepare($query);
        $roomId = is_object($roomId) ? json_encode($roomId) : $roomId;
        $stmt->bindParam(":room_id", $roomId);

        if($stmt->execute()) {
            return true;
        }
        return false;
    }

    // Get last message time in room
    public function getLastMessageTime($roomId) {
        $query = "SELECT MAX(created_at) as last_message_time FROM " . $this->table_name . " WHERE room_id = :room_id";
        $stmt = $this->conn->prepare($query);
        $roomId = is_object($roomId) ? json_encode($roomId) : $roomId;
        $stmt->bindParam(":room_id", $roomId);
        $stmt->execute();

        $result = $stmt->fetch(PDO::FETCH_ASSOC);
        return $result['last_message_time'];
    }
    
    // Update message status
    public function updateStatus($messageId, $status) {
        $query = "UPDATE " . $this->table_name . " SET status = :status WHERE id = :message_id";
        $stmt = $this->conn->prepare($query);
        
        $messageId = is_object($messageId) ? json_encode($messageId) : $messageId;
        $status = is_object($status) ? json_encode($status) : $status;
        
        $stmt->bindParam(":message_id", $messageId);
        $stmt->bindParam(":status", $status);
        
        return $stmt->execute();
    }
    
    // Mark messages as seen by a user
    public function markAsSeen($messageIds, $userId) {
        if (empty($messageIds)) {
            return true;
        }
        
        // Create placeholders for the IN clause
        $placeholders = str_repeat('?,', count($messageIds) - 1) . '?';
        $query = "UPDATE " . $this->table_name . " 
                  SET status = 'seen', seen_at = NOW(), 
                      seen_by = CASE 
                          WHEN seen_by IS NULL THEN JSON_ARRAY(JSON_OBJECT('user_id', ?, 'seen_at', NOW()))
                          ELSE JSON_ARRAY_APPEND(seen_by, '$', JSON_OBJECT('user_id', ?, 'seen_at', NOW()))
                      END
                  WHERE id IN ($placeholders) AND user_id != ?";
        
        $stmt = $this->conn->prepare($query);
        
        // Flatten the parameters array: [userId, userId, ...messageIds..., userId]
        $params = array_merge([$userId, $userId], $messageIds, [$userId]);
        return $stmt->execute($params);
    }
    
    // Get message statuses for specific messages
    public function getStatuses($messageIds) {
        if (empty($messageIds)) {
            return [];
        }
        
        $placeholders = str_repeat('?,', count($messageIds) - 1) . '?';
        $query = "SELECT id, status FROM " . $this->table_name . " WHERE id IN ($placeholders)";
        
        $stmt = $this->conn->prepare($query);
        $stmt->execute($messageIds);
        
        $results = [];
        while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
            $results[$row['id']] = $row['status'];
        }
        
        return $results;
    }
    
    // Get message info for the info popup
    public function getMessageInfo($messageId) {
        $query = "SELECT id, created_at, status, seen_by FROM " . $this->table_name . " WHERE id = :message_id";
        $stmt = $this->conn->prepare($query);
        
        $messageId = is_object($messageId) ? json_encode($messageId) : $messageId;
        $stmt->bindParam(":message_id", $messageId);
        $stmt->execute();
        
        $result = $stmt->fetch(PDO::FETCH_ASSOC);
        
        if ($result) {
            $result['seen_by'] = $result['seen_by'] ? json_decode($result['seen_by'], true) : [];
        }
        
        return $result;
    }
}
?>