<?php
// Room Model
class Room {
    private $conn;
    private $table_name = "rooms";

    public $id;
    public $room_password;
    public $auto_daily_delete;
    public $created_at;

    public function __construct($db) {
        $this->conn = $db;
    }

    // Create a new room
    public function create() {
        $query = "INSERT INTO " . $this->table_name . " 
                  SET id=:id, room_password=:room_password, auto_daily_delete=:auto_daily_delete";

        $stmt = $this->conn->prepare($query);

        $this->room_password = password_hash($this->room_password, PASSWORD_DEFAULT);
        
        // Convert boolean to integer for TINYINT
        $auto_delete_int = $this->auto_daily_delete ? 1 : 0;

        $stmt->bindParam(":id", $this->id);
        $stmt->bindParam(":room_password", $this->room_password);
        $stmt->bindParam(":auto_daily_delete", $auto_delete_int, PDO::PARAM_INT);

        if($stmt->execute()) {
            return true;
        }
        return false;
    }

    // Check if room exists and password is valid
    public function validatePassword($roomId, $password) {
        $query = "SELECT id, room_password FROM " . $this->table_name . " WHERE id = :room_id LIMIT 1";
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(":room_id", $roomId);
        $stmt->execute();

        if ($stmt->rowCount() > 0) {
            $row = $stmt->fetch(PDO::FETCH_ASSOC);
            return password_verify($password, $row['room_password']);
        }
        return false;
    }

    // Get room settings
    public function getSettings($roomId) {
        $query = "SELECT auto_daily_delete FROM " . $this->table_name . " WHERE id = :room_id LIMIT 1";
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(":room_id", $roomId);
        $stmt->execute();

        if ($stmt->rowCount() > 0) {
            return $stmt->fetch(PDO::FETCH_ASSOC);
        }
        return false;
    }

    // Check if room is full (has 2 users)
    public function isRoomFull($roomId) {
        $query = "SELECT COUNT(*) as user_count FROM users WHERE room_id = :room_id";
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(":room_id", $roomId);
        $stmt->execute();

        $row = $stmt->fetch(PDO::FETCH_ASSOC);
        return $row['user_count'] >= 2;
    }
}
?>