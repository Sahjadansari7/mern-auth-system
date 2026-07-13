# 🔐 MERN Authentication System

A full-stack, production-ready authentication system built with the MERN stack.  
Features JWT-based auth, bcrypt password hashing, protected routes, and a stunning dark glassmorphism UI.

---

## ✨ Features

- **Secure Registration & Login** — Input validation, unique email check, clear error messages
- **JWT Authentication** — 7-day signed tokens stored in `localStorage`
- **bcrypt Password Hashing** — 10 salt rounds, never stored in plain text
- **Protected Routes** — Unauthenticated users redirected to `/login`
- **Auto Logout** — 401 responses trigger automatic token clearance
- **Password Strength Meter** — Real-time visual feedback on registration
- **Show/Hide Password** — Toggle password visibility on both forms
- **Dark Glassmorphism UI** — Indigo/violet neon palette with animated background blobs
- **Fully Responsive** — Mobile hamburger nav, fluid grid layouts, touch-friendly inputs
- **Dashboard** — Secure welcome screen with security overview and account details

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite, React Router v6 |
| Styling | Vanilla CSS (custom design system) |
| HTTP Client | Axios (with interceptors) |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Auth | JSON Web Token (JWT) |
| Password | bcryptjs (10 rounds) |
| Validation | express-validator |

---

## 📂 Project Structure

```
Authentication System/
├── server/
│   ├── config/db.js          # MongoDB connection
│   ├── middleware/auth.js     # JWT verification middleware
│   ├── models/User.js         # Mongoose User model + bcrypt hook
│   ├── routes/auth.js         # Auth API routes
│   ├── server.js              # Express app entry point
│   └── .env                   # Environment variables
│
└── client/
    └── src/
        ├── api/axios.js        # Axios + interceptors
        ├── context/AuthContext.jsx  # Global auth state
        ├── components/
        │   ├── Navbar.jsx
        │   ├── ProtectedRoute.jsx
        │   └── Spinner.jsx
        ├── pages/
        │   ├── Login.jsx
        │   ├── Register.jsx
        │   └── Dashboard.jsx
        ├── styles/index.css    # Full design system
        └── App.jsx             # Router + routes
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js ≥ 18
- MongoDB running locally (`mongod`) OR a MongoDB Atlas URI

### 1. Start the Backend

```bash
cd server
# Edit .env if needed (MONGO_URI, JWT_SECRET)
npm run dev       # requires nodemon: npm install -g nodemon
# or
npm start
```

Server starts at → `http://localhost:5000`

### 2. Start the Frontend

```bash
cd client
npm run dev
```

Client starts at → `http://localhost:5173`

---

## 🔌 API Endpoints

| Method | Route | Auth | Description |
|---|---|---|---|
| POST | `/api/auth/register` | ❌ | Register new user |
| POST | `/api/auth/login` | ❌ | Login, returns JWT |
| GET | `/api/auth/me` | ✅ Bearer | Get current user |
| GET | `/api/health` | ❌ | Server health check |

### Register Request Body
```json
{ "name": "John Doe", "email": "john@example.com", "password": "secret123" }
```

### Login Request Body
```json
{ "email": "john@example.com", "password": "secret123" }
```

### Success Response
```json
{
  "success": true,
  "token": "<jwt>",
  "user": { "id": "...", "name": "John Doe", "email": "john@example.com", "createdAt": "..." }
}
```

---

## 🔒 Security Notes

- JWT secret **must** be changed in production (`JWT_SECRET` in `.env`)
- Use HTTPS in production
- Consider adding rate limiting (`express-rate-limit`) for auth routes
- Token stored in `localStorage` — consider `httpOnly` cookies for XSS protection in high-security apps

---

## 📄 License

MIT
