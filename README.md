# TaskFlow — Smart Task Management System

A full-stack task management application built with **React**, **Node.js/Express**, and **MongoDB**.

---

## Features

- **Authentication** — JWT-based signup/login with bcrypt password hashing
- **Task Management** — Create, update, delete, and toggle tasks
- **Filtering & Search** — Filter by status/priority, debounced title search
- **Dashboard Stats** — Live totals for all, completed, and pending tasks
- **Overdue Detection** — Overdue tasks are highlighted automatically
- **Dark / Light Mode** — Toggle persisted to localStorage
- **Responsive Design** — Works on mobile, tablet, and desktop

---

## Project Structure

```
smart-task-manager/
│
├── server/                         # Express REST API
│   ├── config/
│   │   └── db.js                   # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js       # Signup / login logic
│   │   └── taskController.js       # Task CRUD logic
│   ├── middleware/
│   │   └── auth.js                 # JWT verification middleware
│   ├── models/
│   │   ├── User.js                 # User schema + bcrypt hooks
│   │   └── Task.js                 # Task schema
│   ├── routes/
│   │   ├── auth.js                 # POST /api/auth/signup|login
│   │   └── tasks.js                # GET|POST|PUT|DELETE /api/tasks
│   ├── utils/
│   │   └── generateToken.js        # JWT signing helper
│   ├── server.js                   # Express entry point
│   ├── .env.example
│   └── package.json
│
└── client/                         # React frontend (Vite)
    ├── public/
    ├── src/
    │   ├── components/
    │   │   ├── Loader.jsx
    │   │   ├── Navbar.jsx
    │   │   ├── PrivateRoute.jsx
    │   │   ├── TaskCard.jsx
    │   │   └── TaskModal.jsx
    │   ├── context/
    │   │   ├── AuthContext.jsx      # User auth state
    │   │   └── ThemeContext.jsx     # Dark/light mode state
    │   ├── pages/
    │   │   ├── Login.jsx
    │   │   ├── Signup.jsx
    │   │   └── Dashboard.jsx
    │   ├── services/
    │   │   ├── api.js              # Axios instance + interceptors
    │   │   ├── authService.js      # Auth API calls
    │   │   └── taskService.js      # Task API calls
    │   ├── App.jsx                 # Router + providers
    │   ├── main.jsx
    │   └── index.css               # Global styles + CSS variables
    ├── index.html
    ├── vite.config.js
    ├── .env.example
    └── package.json
```

---

## Prerequisites

- **Node.js** v18 or later
- **MongoDB** running locally _or_ a [MongoDB Atlas](https://www.mongodb.com/atlas) URI
- **npm** v9+

---

## Setup & Installation

### 1. Clone the repository

```bash
git clone https://github.com/your-username/smart-task-manager.git
cd smart-task-manager
```

---

### 2. Configure the backend

```bash
cd server
cp .env.example .env
```

Open `server/.env` and fill in your values:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/smart-tasks
JWT_SECRET=replace_with_a_long_random_secret_string
NODE_ENV=development
```

Install dependencies:

```bash
npm install
```

---

### 3. Configure the frontend

```bash
cd ../client
cp .env.example .env
```

`client/.env` — the default works if the backend runs on port 5000:

```env
VITE_API_URL=http://localhost:5000/api
```

Install dependencies:

```bash
npm install
```

---

## Running the Application

Open **two terminal windows/tabs**:

**Terminal 1 — Backend (Express)**

```bash
cd server
npm run dev        # uses nodemon for hot-reload
```

Server starts at: `http://localhost:5000`

**Terminal 2 — Frontend (Vite + React)**

```bash
cd client
npm run dev
```

App opens at: **http://localhost:5173**

---

## API Reference

| Method   | Endpoint            | Auth | Description                         |
|----------|---------------------|------|-------------------------------------|
| `POST`   | `/api/auth/signup`  | —    | Register a new user                 |
| `POST`   | `/api/auth/login`   | —    | Login and receive JWT               |
| `GET`    | `/api/tasks`        | ✓    | List tasks (supports query filters) |
| `POST`   | `/api/tasks`        | ✓    | Create a new task                   |
| `PUT`    | `/api/tasks/:id`    | ✓    | Update a task by ID                 |
| `DELETE` | `/api/tasks/:id`    | ✓    | Delete a task by ID                 |

### Query Parameters for `GET /api/tasks`

| Param      | Values                     | Description              |
|------------|----------------------------|--------------------------|
| `status`   | `Pending` \| `Completed`   | Filter by task status    |
| `priority` | `Low` \| `Medium` \| `High`| Filter by priority level |
| `search`   | any string                 | Search by task title     |

**Example:**

```
GET /api/tasks?status=Pending&priority=High&search=deploy
```

---

## Environment Variables

### Backend (`server/.env`)

| Variable     | Required | Description                                  |
|--------------|----------|----------------------------------------------|
| `PORT`       | No       | Port to run Express on (default: `5000`)     |
| `MONGO_URI`  | Yes      | MongoDB connection string                    |
| `JWT_SECRET` | Yes      | Secret key for signing JWT tokens            |
| `NODE_ENV`   | No       | `development` or `production`               |

### Frontend (`client/.env`)

| Variable        | Required | Description                                 |
|-----------------|----------|---------------------------------------------|
| `VITE_API_URL`  | No       | Backend API base URL (default shown below)  |

Default: `http://localhost:5000/api` (handled by Vite proxy in dev)

---

## Production Build

```bash
# Build frontend
cd client && npm run build

# Serve the /dist folder from your Express server or a CDN
# Then run the backend in production mode:
cd ../server
NODE_ENV=production npm start
```

---

## Tech Stack

| Layer        | Technology                            |
|--------------|---------------------------------------|
| Frontend     | React 18, React Router v6, Vite       |
| HTTP Client  | Axios (with request/response interceptors) |
| Backend      | Node.js, Express.js                   |
| Database     | MongoDB, Mongoose                     |
| Auth         | JWT (jsonwebtoken), bcryptjs          |
| Validation   | express-validator                     |
| Styling      | Pure CSS with CSS custom properties   |
