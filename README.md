
# People Management System - Backend

This is the backend server for the **People Management System (PMS)**, built with **Node.js**, **Express**, and **MongoDB**. It supports features like authentication, role-based access control, employee feedback, attendance tracking, and performance management.

## 🔧 Tech Stack

- Node.js
- Express.js
- MongoDB (via Mongoose)
- JWT for authentication
- bcrypt for password hashing
- Role-based middleware

---

## 📁 Project Structure

```

PMS-backend/
│
├── controllers/           # All business logic
├── models/                # Mongoose schemas/models
├── routes/                # Express route handlers
├── middleware/            # Auth, role protection
├── config/                # DB connection
├── utils/                 # Utility functions
├── dao/                   # DB access logic
├── .env                   # Environment variables
├── server.js              # Entry point

````

---

## ⚙️ Setup Instructions

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/pms-backend.git
cd pms-backend
````

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Variables

Create a `.env` file in the root directory with the following keys:

```env
PORT=5000
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_secret_key
```

### 4. Run the Server

```bash
# Development
npm run dev

# Production
npm start
```

Server will be available at `http://localhost:3000`.

---

## 🔐 Authentication and Authorization

* **JWT-based authentication** for users.
* **Role-based access** (`admin`, `employee`).
* Middleware: `protect`, `isAdmin`

---

## 📬 API Endpoints (Summary)

### Auth

* `POST /api/auth/register`
* `POST /api/auth/login`

### Users

* `GET /api/users/profile`
* `PUT /api/users/update`

### Feedback

* `POST /api/feedback/`
* `GET /api/feedback/:receiverId`
* `GET /api/feedback/` (admin only)
* `GET /api/feedback/top-performers/all` (admin only)

### Attendance

* `POST /api/attendance/checkin`
* `POST /api/attendance/checkout`
* `GET /api/attendance/` (admin/superadmin)


---

## ✨ Features

* ✅ User authentication with roles
* ✅ Admin/HR can manage users
* ✅ Employee feedback system
* ✅ Attendance check-in/out
* ✅ Top performer listing



