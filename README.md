# Couples Chat App

A secure, mobile-first chat application for couples with features like auto-delete, masking, and more.

## Features

- Create/join password-protected chat rooms
- Mask names for privacy
- Auto daily delete option
- File sharing (images/videos)
- Reply to messages
- Delete own messages or entire chat
- Mobile-first WhatsApp-inspired UI
- Secure authentication

## Tech Stack

- Frontend: React, TypeScript, Tailwind CSS
- Backend: PHP, MySQL
- Authentication: JWT-like token system

## Setup Instructions

### Prerequisites

- PHP 7.4+
- MySQL 5.7+
- Node.js 14+
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Configure your database in `config/database.php`:
```php
private $host = "localhost";
private $db_name = "couples_chat";
private $username = "your_username";
private $password = "your_password";
```

3. Create the database tables using the `database.sql` file:
```sql
mysql -u your_username -p your_database < ../database.sql
```

4. Make sure your web server can serve the `backend/api` directory as the API endpoint.

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the frontend directory:
```
REACT_APP_API_URL=http://localhost/backend/api
```

4. Start the development server:
```bash
npm start
```

### Running the Application

1. Make sure your backend API is accessible via the URL specified in `REACT_APP_API_URL`
2. Start the frontend with `npm start`
3. The application will open in your browser at http://localhost:3000

## API Endpoints

- `POST /create-room` - Create a new chat room
- `POST /join-room` - Join an existing chat room
- `GET /messages/{room_id}` - Get messages for a room
- `POST /send-message` - Send a message
- `DELETE /delete-message/{message_id}` - Delete a message
- `DELETE /delete-all-messages/{room_id}` - Delete all messages in a room
- `GET /room-settings/{room_id}` - Get room settings
- `POST /upload` - Upload a file

## Security Features

- Password hashing using PHP's password_hash()
- Token-based authentication
- Input sanitization
- File upload validation
- Rate limiting (1 message per second)
- SQL injection prevention with prepared statements

## Testing the Application

1. Create a new room with a mask name and password
2. Share the room ID and password with your partner
3. Have your partner join the room using the same credentials
4. Test messaging, file sharing, and other features
5. Verify auto-delete functionality if enabled