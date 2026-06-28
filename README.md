# Task Tracker Pro

A modern, production-ready full-stack task management application built with the MERN stack (MongoDB, Express, React, Node.js). Designed with a clean SaaS dashboard interface — search, filter, sort, and manage tasks with a polished, responsive UI and dark mode support.

## Features

- ✅ Create, read, update, and delete tasks (full CRUD)
- 🔍 Instant search by task title
- 🧰 Filter by status: All / Pending / In Progress / Completed
- ↕️ Sort by Newest, Oldest, Priority, or Due Date
- 🎨 Modern SaaS dashboard UI with glassmorphism navbar and gradient header
- 🌙 Dark mode toggle (persisted in local storage)
- 📊 Live dashboard stats: total, completed, pending, high priority counters
- 🔔 Toast notifications for create / update / delete / errors
- ⏳ Loading states and empty-state illustration
- 🗑️ Confirmation modal before deleting a task
- 📱 Fully responsive (3 columns desktop, 2 tablet, 1 mobile) with collapsible sidebar
- 🛡️ Server-side validation, centralized error handling, and proper HTTP status codes

## Tech Stack

**Frontend:** React (Vite), React Router DOM, Axios, React Toastify, Tailwind CSS, React Icons
**Backend:** Node.js, Express.js, MongoDB Atlas, Mongoose, dotenv, cors

## Folder Structure

```
task-tracker/
├── client/
│   ├── src/
│   │   ├── components/      # Navbar, Sidebar, TaskCard, TaskForm, TaskList, SearchBar, FilterBar, Loader, EmptyState, DeleteModal
│   │   ├── pages/           # Dashboard, NotFound
│   │   ├── services/        # api.js (Axios instance + endpoints)
│   │   ├── hooks/           # useTasks.js (data + state logic)
│   │   ├── styles/          # theme.css (Tailwind + custom theme)
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── vercel.json
│   └── package.json
├── server/
│   ├── controllers/         # taskController.js
│   ├── models/              # Task.js
│   ├── routes/               # taskRoutes.js
│   ├── middleware/          # errorMiddleware.js
│   ├── server.js
│   ├── .env.example
│   └── package.json
├── render.yaml
├── package.json
└── README.md
```

## Installation

Clone the repository, then install dependencies for both the client and server.

```bash
# from the project root
npm run install:all

# or manually
cd server && npm install
cd ../client && npm install
```

## Environment Variables

### Server (`server/.env`)

Copy `server/.env.example` to `server/.env` and fill in your values:

```
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string_here
CLIENT_URL=http://localhost:5173
```

### Client (`client/.env`)

Copy `client/.env.example` to `client/.env`:

```
VITE_API_URL=http://localhost:5000/api
```

## MongoDB Atlas Setup

1. Create a free account at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas).
2. Create a new Cluster (the free M0 tier is sufficient).
3. Under **Database Access**, create a database user with a username/password.
4. Under **Network Access**, allow access from your IP (or `0.0.0.0/0` for development/Render).
5. Click **Connect** → **Drivers** → copy the connection string.
6. Replace `<username>`, `<password>`, and add your database name, then paste it into `MONGO_URI` in `server/.env`.

Example:
```
MONGO_URI=mongodb+srv://myuser:mypassword@cluster0.mongodb.net/taskTrackerDB?retryWrites=true&w=majority
```

## Running Locally

Open two terminals.

**Terminal 1 — Backend**
```bash
cd server
npm run dev
```
Server runs at `http://localhost:5000`.

**Terminal 2 — Frontend**
```bash
cd client
npm run dev
```
Client runs at `http://localhost:5173`.

The app should work immediately once a valid MongoDB connection string is added to `server/.env`.

## API Documentation

Base URL: `/api/tasks`

| Method | Endpoint          | Description        | Success Code |
|--------|-------------------|---------------------|---------------|
| GET    | `/api/tasks`      | Get all tasks       | 200           |
| POST   | `/api/tasks`      | Create a new task   | 201           |
| PUT    | `/api/tasks/:id`  | Update a task       | 200           |
| DELETE | `/api/tasks/:id`  | Delete a task       | 200           |

**Error codes:** `400` (validation error), `404` (task not found), `500` (server error)

### Task Schema

| Field       | Type   | Required | Allowed Values                          |
|-------------|--------|----------|------------------------------------------|
| title       | String | Yes      | max 80 chars                              |
| description | String | Yes      | max 300 chars                             |
| status      | String | No       | Pending, In Progress, Completed (default: Pending) |
| priority    | String | No       | Low, Medium, High (default: Medium)       |
| dueDate     | Date   | No       | —                                          |

### Example: Create Task

```bash
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Design homepage","description":"Create wireframes","priority":"High","status":"Pending","dueDate":"2026-07-15"}'
```

## Deployment

### Backend → Render

1. Push this repository to GitHub.
2. On [Render](https://render.com), create a **New Web Service** and connect your repo.
3. Set **Root Directory** to `server`.
4. Build Command: `npm install`
5. Start Command: `npm start`
6. Add environment variables: `MONGO_URI`, `CLIENT_URL` (your Vercel URL), `PORT` (optional, Render sets this automatically).
7. Deploy. Note your live API URL, e.g. `https://task-tracker-api.onrender.com`.

A `render.yaml` blueprint is included at the repo root for one-click Render setup.

### Frontend → Vercel

1. On [Vercel](https://vercel.com), import the repository.
2. Set **Root Directory** to `client`.
3. Framework Preset: **Vite**.
4. Build Command: `npm run build`, Output Directory: `dist`.
5. Add environment variable: `VITE_API_URL` = your Render API URL + `/api` (e.g. `https://task-tracker-api.onrender.com/api`).
6. Deploy.

After deployment, update `CLIENT_URL` on Render to match your live Vercel domain so CORS works correctly.

## Screenshots

> _Add screenshots of the dashboard, task form, and mobile view here._

- `screenshots/dashboard.png`
- `screenshots/task-form.png`
- `screenshots/mobile-view.png`

## Future Improvements

- User authentication (JWT) with per-user task ownership
- Drag-and-drop Kanban board view
- Task categories/tags and labels
- Recurring tasks and reminders/notifications
- File attachments per task
- Activity/audit log per task
- Unit and integration test coverage (Jest, React Testing Library)

## License

MIT
