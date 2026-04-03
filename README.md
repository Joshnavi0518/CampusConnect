# Campus Connect (Full-Stack)

A beginner-friendly full-stack web app built with:

- React (frontend)
- Node.js + Express (backend)
- MongoDB + Mongoose (database)

It demonstrates:

- Role-based login (`admin` and `user`)
- CRUD-style operations for clubs and events (create + read in this version)
- API integration between React and Express
- MongoDB document relationships (`Event` references `Club`)

---

## 1) Project Structure and Why Each File Exists

```text
CampusConnect/
  backend/
    src/
      config/db.js
      controllers/
        authController.js
        clubController.js
        eventController.js
      middleware/auth.js
      models/
        User.js
        Club.js
        Event.js
      routes/
        authRoutes.js
        clubRoutes.js
        eventRoutes.js
      seed/seedUsers.js
      server.js
    .env.example
    package.json
  frontend/
    src/
      components/ProtectedRoute.jsx
      pages/
        LoginPage.jsx
        AdminDashboard.jsx
        ClubsPage.jsx
        ClubDetailsPage.jsx
      services/api.js
      App.jsx
      main.jsx
      styles.css
    index.html
    vite.config.js
    package.json
  .gitignore
  README.md
```

### Backend

- `backend/src/server.js`  
  Main entry point. Creates Express app, connects database, seeds default users, and mounts all `/api` routes.

- `backend/src/config/db.js`  
  Keeps MongoDB connection logic in one place (clean and reusable).

- `backend/src/models/User.js`  
  User schema with `username`, `password`, and `role` (`admin` or `user`).

- `backend/src/models/Club.js`  
  Club schema for `name`, `category`, `description`.

- `backend/src/models/Event.js`  
  Event schema with `clubId` as reference to `Club` (MongoDB relationship).

- `backend/src/controllers/authController.js`  
  Business logic for login (`POST /login`).

- `backend/src/controllers/clubController.js`  
  Business logic for getting and creating clubs.

- `backend/src/controllers/eventController.js`  
  Business logic for getting events by club and creating events.

- `backend/src/middleware/auth.js`  
  Admin-only middleware for protected routes (`POST /clubs`, `POST /events`).

- `backend/src/routes/*.js`  
  Defines API endpoints and attaches matching controller + middleware.

- `backend/src/seed/seedUsers.js`  
  Auto-creates default users so the app works immediately on first run.

- `backend/.env.example`  
  Example environment variables (copy to `.env`).

### Frontend

- `frontend/src/main.jsx`  
  React app bootstrap with `BrowserRouter`.

- `frontend/src/App.jsx`  
  All route definitions (`/`, `/admin`, `/clubs`, `/clubs/:clubId`).

- `frontend/src/components/ProtectedRoute.jsx`  
  Role-based route guard for admin/user pages.

- `frontend/src/services/api.js`  
  Centralized API calls (`login`, `clubs`, `events`) to keep UI components clean.

- `frontend/src/pages/LoginPage.jsx`  
  Login form and role-based redirect after successful auth.

- `frontend/src/pages/AdminDashboard.jsx`  
  Admin-only page to add clubs/events and view all clubs/events.

- `frontend/src/pages/ClubsPage.jsx`  
  User page showing clubs grouped into Tech and Non-Tech.

- `frontend/src/pages/ClubDetailsPage.jsx`  
  Shows one club’s details and all events related to that club.

- `frontend/src/styles.css`  
  Simple clean styling, kept minimal for readability.

- `frontend/index.html` and `frontend/vite.config.js`  
  Required Vite setup for serving and building React app.

---

## 2) Setup Steps (Run in Order)

## Prerequisites

- Node.js (v18+ recommended)
- MongoDB local server or MongoDB Atlas connection string

## Backend Setup

1. Open terminal:
   - `cd backend`
2. Create env file:
   - Copy `.env.example` to `.env`
3. Update `.env`:
   - `MONGO_URI=<your_mongodb_connection_string>`
4. Start backend:
   - `npm run dev`

Backend runs on: `http://localhost:5000`

## Frontend Setup

1. Open new terminal:
   - `cd frontend`
2. Start frontend:
   - `npm run dev`

Frontend runs on: `http://localhost:5173` (default Vite port)

---

## 3) Default Login Credentials

- Admin:
  - Username: `admin`
  - Password: `admin123`
- User:
  - Username: `student`
  - Password: `user123`

---

## 4) API Endpoints Implemented

- `POST /api/login`
- `GET /api/clubs`
- `POST /api/clubs` (admin only)
- `GET /api/events/:clubId`
- `POST /api/events` (admin only)

---

## 5) Notes for Resume / Learning

- This app is intentionally simple and modular.
- Role checks are implemented in backend middleware.
- Data relationship is shown using `Event.clubId -> Club._id`.
- For production, you should upgrade auth to hashed passwords + JWT.
