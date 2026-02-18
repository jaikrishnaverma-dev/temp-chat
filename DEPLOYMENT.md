# Couples Chat App - Deployment Guide

This guide explains how to run the Couples Chat App in both local development and production environments.

---

## 🚀 Local Development

The app is designed to work seamlessly with XAMPP (or any PHP server) and React's development server.

### Prerequisites
- **Node.js** & **npm** installed
- **XAMPP**, **MAMP**, or any **PHP/MySQL** server running

### 1. Backend Setup (One-time)
1. Start XAMPP (Apache & MySQL).
2. Create a database named `couples_chat` in phpMyAdmin.
3. Import the `database.sql` file located in the project root.
4. Ensure the `backend` folder is accessible via your local server (e.g., `http://localhost/couples-chat-app/backend`).

### 2. Frontend Setup
1. Open a terminal in the `frontend` folder:
   ```bash
   cd frontend
   npm install
   ```
2. Start the development server:
   ```bash
   npm start
   ```
3. The app will open at `http://localhost:3000`.

### 3. How It Works Locally
- The React app runs on port `3000`.
- The PHP backend runs on port `80` (XAMPP default).
- We have configured `frontend/src/config.ts` to automatically point API requests to `http://localhost/couples-chat-app/backend` when in development mode.
- We have enabled CORS in `backend/api/index.php` to allow the frontend to talk to the backend.

---

## 🌐 Server Deployment (Production)

To deploy to a live server (cPanel, VPS, etc.), follow these steps:

### 1. Build the Frontend
1. Open a terminal in the `frontend` directory.
2. Run the build command:
   ```bash
   npm run build
   ```
   This creates a `build` folder containing optimized static files (HTML, CSS, JS).

### 2. Prepare the Files
1. Copy the entire `backend` folder from the project root.
2. Paste it **inside** the `frontend/build` folder.
   
   **IMPORTANT:** Ensure you copy hidden files (starting with `.`) like `.htaccess` inside `backend/api/`. This file is required for login to work properly.

   **Your `build` folder structure should look like this:**
   ```
   build/
   ├── backend/         <-- PHP Backend here (with .htaccess in api/)
   ├── static/
   ├── index.html
   ├── favicon.ico
   └── ... other files
   ```

### 3. Configure Database for Production
1. Open `frontend/build/backend/config/database.php`.
2. Update the credentials with your **server's database details**:
   ```php
   private $host = "localhost";
   private $db_name = "your_server_db_name";
   private $username = "your_server_db_user";
   private $password = "your_server_db_password";
   ```

### 4. Upload to Server
1. Upload the **contents** of the `frontend/build` folder to your server's public directory (e.g., `public_html`).
2. Create the database on your server and import `database.sql`.

### 5. How It Works in Production
- The frontend and backend are now on the same domain.
- `frontend/src/config.ts` automatically detects production mode and uses relative paths (e.g., `/backend/api/...`).
- No CORS issues will occur because everything is on the same origin.

---

## 🛠 Troubleshooting

### CORS Errors Locally?
Check `backend/api/index.php` and ensure these lines exist at the top:
```php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, GET, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
```

### 404 Not Found on API?
- Ensure the `backend` folder is uploaded correctly inside the root directory on the server.
- specific check: `https://yourdomain.com/backend/api/index.php` should NOT return a 404 (it might return "Method not allowed" or valid JSON, which is good).

### Database Connection Error?
- Double-check `backend/config/database.php` credentials.
- Ensure the database user has privileges to access the database.

---

## 📱 Mobile Responsiveness
The app uses `100dvh` (Dynamic Viewport Height) to ensure the chat input is always visible on mobile browsers (Safari/Chrome on iOS/Android). No extra configuration is needed.

---

**Happy Deployed! 🚀**
