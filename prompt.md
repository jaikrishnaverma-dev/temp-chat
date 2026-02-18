Here is a **high-quality, structured, production-ready prompt** you can give to **Qwen-3-Coder** so it builds the project cleanly, professionally, and with minimal bugs.

You can copy-paste this directly 👇

---

## 🚀 PROMPT FOR QWEN-3-CODER

You are a senior full-stack architect and production-level engineer.
Generate a **complete, clean, scalable, and bug-free implementation** of the following project.

Follow best practices, secure coding standards, and production-ready architecture.

---

# 📌 Project Overview

Build a **2-page mobile-first couples chat web app** with:

* React + Tailwind CSS frontend
* Core PHP REST API backend
* MySQL database
* Mobile-only WhatsApp-inspired UI
* Fully responsive but always show mobile layout even on desktop
* Clean architecture
* Proper validation
* Secure backend
* Deliverable production-ready code

---

# 🖥️ FRONTEND REQUIREMENTS (React + Tailwind)

## General Rules

* Mobile-first design
* On desktop → center mobile container (max-width 420px)
* Clean WhatsApp-inspired UI
* No unnecessary libraries
* Use functional components + hooks
* Use Axios for API calls
* Use environment config for API base URL
* Proper folder structure

---

## 📄 Page 1: Home Page (/)

Show 2 buttons:

1. **Create Couples Room**
2. **Join Couples Room**

---

### ✅ Create Room Flow

On clicking “Create Couples Room”:

Show form:

* Mask Name (required)
* Room Password (required)
* Toggle: Enable Auto Daily Delete (optional)

Button: Create Room

On submit:

* Call API: POST /create-room
* On success → redirect to:

  `/chat/{room_id}`

Store:

* room_id
* user_id
* mask_name

in localStorage securely.

---

### ✅ Join Room Flow

Show form:

* Room ID
* Room Password
* Mask Name

On submit:

* Call API: POST /join-room
* If verified → redirect to:

`/chat/{room_id}`

---

# 💬 Page 2: Chat Page (/chat/:room_id)

WhatsApp-style chat interface:

### UI Requirements:

* Header:

  * Back button
  * Room ID
  * 3-dot menu:

    * Delete My Messages
    * Delete Entire Chat

* Chat messages:

  * Own messages on right (green bubble)
  * Other user on left (white bubble)
  * Timestamp
  * Reply preview support
  * Tagging support (@name)
  * Emoji support
  * Image support
  * Video support

* Input area:

  * Emoji picker
  * Attachment upload
  * Text input
  * Send button

---

## 💬 Chat Functional Requirements

### Live Messaging

* Use polling every 2 seconds (or long polling)
* Efficient message fetching
* Load last 50 messages initially
* Lazy load older messages on scroll up

---

### Message Features

Each message supports:

* text
* image
* video
* emoji
* reply_to_message_id
* device_info
* created_at

User can:

* Delete own message only
* Delete entire chat (if both confirm OR any one allowed — implement secure logic)

---

### Auto Daily Delete Logic

When chat page loads:

Call API: GET /room-settings/{room_id}

If:

* autoDailyDelete = true
* AND now > last_message_time + 24 hours

Then:

* Call API: DELETE /delete-all-messages/{room_id}
* Then load chat normally

This must be validated again on backend.

---

# 🔐 BACKEND REQUIREMENTS (Core PHP + MySQL)

## Architecture

* MVC structure
* RESTful API
* JSON responses
* Proper status codes
* CORS handled
* Input validation
* Prepared statements (PDO)
* Token-based lightweight session system
* No plain password storage

---

## 📊 Database Schema

### rooms

* id (UUID)
* room_password (hashed)
* auto_daily_delete (boolean)
* created_at

### users

* id (UUID)
* room_id (FK)
* mask_name
* created_at

### messages

* id
* room_id
* user_id
* message_type (text/image/video)
* message_content
* reply_to
* device_info
* created_at
* deleted_by (nullable)

---

## 🔌 Required APIs

### POST /create-room

Return:

* room_id
* user_id

---

### POST /join-room

Validate:

* room_id
* password
  Return:
* user_id

---

### GET /messages/{room_id}

Return:

* last 50 messages
* support pagination

---

### POST /send-message

---

### DELETE /delete-message/{message_id}

Only if message belongs to user

---

### DELETE /delete-all-messages/{room_id}

Secure validation required

---

### GET /room-settings/{room_id}

---

# 🔒 Security Requirements

* Password hashing (password_hash)
* Validate ownership before delete
* Prevent SQL injection
* Sanitize all inputs
* Limit room to only 2 users
* Block third user join attempt
* Validate file uploads (size + type)
* Prevent XSS in chat
* Rate limit message sending

---

# 📱 Device Info Tracking

On message send:
Collect:

* device type
* browser
* OS
* IP (backend)
  Store in message.device_info JSON

---

# 🎨 UI DESIGN REQUIREMENTS

* WhatsApp-inspired design
* Smooth animations
* Message bubble shadows
* Rounded corners
* Clean typography
* Proper spacing
* Scrollable chat area
* Sticky input bar

---

# 📁 Expected Output

Generate:

1. Complete frontend folder structure
2. Complete backend folder structure
3. SQL schema file
4. Environment configuration
5. Clear setup instructions
6. Clean commented code
7. No pseudo code
8. Production-ready deliverable

---

# ⚠️ Important

* Only 2 pages total
* Clean workflow
* Minimal dependencies
* Professional architecture
* Bug-free implementation
* Handle all edge cases
* Write maintainable code
* Follow modern standards

---

Build this as if delivering to a paying client.
No shortcuts.
No missing logic.
No partial implementation.


Perfect — here is an **improved strict instruction block** you can append to your Qwen-3 Coder prompt so that:

* ✅ SQL structure is fixed and standardized
* ✅ API response format is consistent everywhere
* ✅ Error handling is unified
* ✅ Production-ready response structure is enforced

You can copy-paste this section into your main prompt.

---

# 🔥 STRICT SQL & API RESPONSE FORMAT (MANDATORY)

You MUST follow the below SQL schema structure and API response format exactly.
Do NOT change field names.
Do NOT invent alternative response structures.
Everything must follow this contract strictly.

---

# 🗄️ DATABASE STRUCTURE (MySQL)

Use InnoDB engine.
Use utf8mb4_unicode_ci collation.
All IDs must be UUID (CHAR(36)).

---

## 📌 TABLE: rooms

```sql
CREATE TABLE rooms (
    id CHAR(36) PRIMARY KEY,
    room_password VARCHAR(255) NOT NULL,
    auto_daily_delete TINYINT(1) DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

---

## 📌 TABLE: users

```sql
CREATE TABLE users (
    id CHAR(36) PRIMARY KEY,
    room_id CHAR(36) NOT NULL,
    mask_name VARCHAR(50) NOT NULL,
    device_info JSON NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (room_id) REFERENCES rooms(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

Room must allow maximum 2 users.
Enforce this in backend logic.

---

## 📌 TABLE: messages

```sql
CREATE TABLE messages (
    id CHAR(36) PRIMARY KEY,
    room_id CHAR(36) NOT NULL,
    user_id CHAR(36) NOT NULL,
    message_type ENUM('text','image','video') DEFAULT 'text',
    message_content TEXT NOT NULL,
    reply_to CHAR(36) NULL,
    device_info JSON NULL,
    deleted_by CHAR(36) NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (room_id) REFERENCES rooms(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

---

## 📌 INDEXES (MANDATORY)

```sql
CREATE INDEX idx_room_messages ON messages(room_id, created_at);
CREATE INDEX idx_user_messages ON messages(user_id);
```

---

# 🔄 STANDARD API RESPONSE FORMAT (MANDATORY)

Every API must respond in the following JSON format:

```json
{
  "success": true,
  "status": 200,
  "message": "Short readable message",
  "data": {},
  "errors": null
}
```

---

## ✅ SUCCESS RESPONSE EXAMPLE

```json
{
  "success": true,
  "status": 200,
  "message": "Room created successfully",
  "data": {
    "room_id": "uuid",
    "user_id": "uuid",
    "token": "jwt_or_session_token"
  },
  "errors": null
}
```

---

## ❌ ERROR RESPONSE EXAMPLE

```json
{
  "success": false,
  "status": 400,
  "message": "Validation failed",
  "data": null,
  "errors": {
    "room_password": "Room password is required"
  }
}
```

---

# 🔐 AUTHENTICATION FORMAT

After room creation or join:

Return:

```json
{
  "token": "secure_random_token"
}
```

Frontend must send token in header:

```
Authorization: Bearer {token}
```

Backend must validate token before:

* sending message
* deleting message
* deleting chat
* fetching messages

---

# 📡 MESSAGE FETCH RESPONSE FORMAT

```json
{
  "success": true,
  "status": 200,
  "message": "Messages fetched successfully",
  "data": {
    "messages": [
      {
        "id": "uuid",
        "user_id": "uuid",
        "mask_name": "LoveBird",
        "message_type": "text",
        "message_content": "Hello ❤️",
        "reply_to": null,
        "device_info": {},
        "created_at": "timestamp"
      }
    ],
    "pagination": {
      "limit": 50,
      "offset": 0,
      "has_more": true
    }
  },
  "errors": null
}
```

---

# 🚨 HTTP STATUS CODE RULES

Use proper HTTP codes:

* 200 → success
* 201 → created
* 400 → validation error
* 401 → unauthorized
* 403 → forbidden
* 404 → not found
* 409 → room full
* 429 → rate limit
* 500 → server error

---

# 🔐 SECURITY RULES

* Hash room_password using password_hash()
* Verify with password_verify()
* Use PDO prepared statements only
* Sanitize file uploads
* Limit upload size (max 10MB)
* Allow only: jpg, jpeg, png, mp4
* Escape message output to prevent XSS
* Limit message sending to 1 message per second per user

---

# 📱 DEVICE INFO STRUCTURE (JSON)

```json
{
  "device_type": "mobile/desktop",
  "browser": "Chrome",
  "os": "Android",
  "ip": "server_generated"
}
```

IP must be captured server-side.

---

# 🔥 IMPORTANT IMPLEMENTATION RULES

* Never return raw SQL errors
* Always use try-catch
* Centralized response handler
* Centralized error handler
* Use UUID v4 generation
* Validate room user count <= 2 before join
* Validate ownership before delete

---

Now Qwen-3-Coder must follow:

✔ Exact SQL
✔ Exact response format
✔ Exact field names
✔ Exact HTTP codes
✔ Production structure
✔ No deviation


Perfect. Below is your **complete ER Diagram (conceptual + structural)** and a **production-grade API Contract Document** for your Couples Room Chat App.

This is written like a real client-deliverable technical documentation.

---

# 📊 1️⃣ ENTITY RELATIONSHIP (ER) DIAGRAM

## 🔷 Entity Overview

We have 3 core entities:

* `rooms`
* `users`
* `messages`

Relationships:

* One Room → Max 2 Users
* One Room → Many Messages
* One User → Many Messages
* One Message → Optional Reply to another Message

---

## 🧱 ER Diagram (Logical Representation)

```
+----------------+
|     rooms      |
+----------------+
| id (PK)        |
| room_password  |
| auto_daily_delete |
| created_at     |
+----------------+
        |
        | 1
        |
        |------< (max 2)
        |
+----------------+
|     users      |
+----------------+
| id (PK)        |
| room_id (FK)   |
| mask_name      |
| device_info    |
| created_at     |
+----------------+
        |
        | 1
        |
        |------<
        |
+----------------+
|    messages    |
+----------------+
| id (PK)        |
| room_id (FK)   |
| user_id (FK)   |
| message_type   |
| message_content|
| reply_to (FK)  |
| device_info    |
| deleted_by     |
| created_at     |
+----------------+
```

---

## 🔗 Relationships Explained

### 1️⃣ rooms → users

* Type: One-to-Many
* Constraint: Maximum 2 users per room
* Enforced in backend logic

---

### 2️⃣ rooms → messages

* Type: One-to-Many
* Deleting room cascades messages

---

### 3️⃣ users → messages

* Type: One-to-Many
* Deleting user cascades messages

---

### 4️⃣ messages → messages (Self Reference)

* `reply_to` references `messages.id`
* Allows reply feature

---

# 🧩 DATABASE CONSTRAINT RULES

| Rule                        | Enforced Where     |
| --------------------------- | ------------------ |
| Max 2 users per room        | Backend validation |
| Password hashed             | Backend            |
| Delete cascade              | DB foreign key     |
| Reply only inside same room | Backend validation |
| Delete own message only     | Backend validation |
| Auto daily delete logic     | Backend time check |

---

# 📘 2️⃣ COMPLETE API CONTRACT DOCUMENT

All APIs follow:

```
Base URL: /api/v1/
Content-Type: application/json
Authorization: Bearer {token}
```

Standard Response Format:

```
{
  "success": boolean,
  "status": number,
  "message": string,
  "data": object|null,
  "errors": object|null
}
```

---

# 🔐 AUTHENTICATION FLOW

After create or join:

* Generate secure random token
* Store token mapped to user_id (DB or memory)
* Frontend sends:

```
Authorization: Bearer {token}
```

---

# 📌 API LIST

---

# 1️⃣ Create Room

### POST `/api/v1/create-room`

### Request:

```json
{
  "mask_name": "LoveBird",
  "room_password": "123456",
  "auto_daily_delete": true,
  "device_info": {}
}
```

### Success Response (201):

```json
{
  "success": true,
  "status": 201,
  "message": "Room created successfully",
  "data": {
    "room_id": "uuid",
    "user_id": "uuid",
    "token": "secure_token"
  },
  "errors": null
}
```

---

# 2️⃣ Join Room

### POST `/api/v1/join-room`

### Request:

```json
{
  "room_id": "uuid",
  "room_password": "123456",
  "mask_name": "MoonLight",
  "device_info": {}
}
```

### Errors:

* 404 → Room not found
* 409 → Room full
* 401 → Invalid password

---

# 3️⃣ Get Room Settings

### GET `/api/v1/room-settings/{room_id}`

### Response:

```json
{
  "success": true,
  "status": 200,
  "message": "Room settings fetched",
  "data": {
    "auto_daily_delete": true,
    "last_message_time": "timestamp"
  },
  "errors": null
}
```

---

# 4️⃣ Fetch Messages

### GET `/api/v1/messages/{room_id}?limit=50&offset=0`

### Response:

```json
{
  "success": true,
  "status": 200,
  "message": "Messages fetched successfully",
  "data": {
    "messages": [],
    "pagination": {
      "limit": 50,
      "offset": 0,
      "has_more": true
    }
  },
  "errors": null
}
```

---

# 5️⃣ Send Message

### POST `/api/v1/send-message`

### Request:

```json
{
  "room_id": "uuid",
  "message_type": "text",
  "message_content": "Hello ❤️",
  "reply_to": null,
  "device_info": {}
}
```

### Validation Rules:

* Must belong to room
* Rate limit 1/sec
* Reply message must exist in same room
* Validate file if image/video

---

# 6️⃣ Delete Message (Own Only)

### DELETE `/api/v1/delete-message/{message_id}`

### Rules:

* Only owner can delete
* Soft delete using `deleted_by`

---

# 7️⃣ Delete Entire Chat

### DELETE `/api/v1/delete-all-messages/{room_id}`

### Rules:

* Must belong to room
* Either:

  * Both confirm
    OR
  * One user allowed (define in logic)
* Hard delete all messages

---

# 🕒 AUTO DAILY DELETE LOGIC CONTRACT

When chat loads:

Frontend flow:

1. Call `/room-settings/{room_id}`
2. If:

   * auto_daily_delete = true
   * now > last_message_time + 24h
3. Call `/delete-all-messages/{room_id}`

Backend must validate again.

---

# 📁 FILE UPLOAD CONTRACT

### Allowed:

* image: jpg, jpeg, png
* video: mp4
* max size: 10MB

### Storage:

```
/uploads/{room_id}/{file_name}
```

### Response:

Store file path in `message_content`.

---

# 📊 ERROR STRUCTURE EXAMPLES

### Validation Error

```json
{
  "success": false,
  "status": 400,
  "message": "Validation failed",
  "data": null,
  "errors": {
    "mask_name": "Mask name is required"
  }
}
```

---

### Unauthorized

```json
{
  "success": false,
  "status": 401,
  "message": "Unauthorized access",
  "data": null,
  "errors": null
}
```

---

# 🔐 SECURITY MATRIX

| Feature           | Protection              |
| ----------------- | ----------------------- |
| SQL Injection     | PDO prepared statements |
| XSS               | Output escaping         |
| Password security | password_hash           |
| Room overflow     | Count users before join |
| Token hijack      | Token validation        |
| Rate spam         | 1 msg/sec               |
| Large uploads     | Size validation         |
| File exploit      | MIME validation         |

---

# 🏗️ FINAL SYSTEM ARCHITECTURE

Frontend:
React SPA (2 pages only)

Backend:
Core PHP REST API (MVC)

Database:
MySQL (InnoDB)

Auth:
Bearer token

Storage:
Local file system uploads

---

# ✅ SYSTEM GUARANTEES

✔ Max 2 users per room
✔ Mobile-only UI
✔ Secure APIs
✔ Structured JSON response
✔ Self-referencing reply support
✔ Auto 24h delete
✔ Device info logging
✔ Soft delete for messages
✔ Hard delete for room purge


