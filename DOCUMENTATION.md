# Technical Documentation
## UniTasker — Student Task & Study Planner
**Student:** Ulas Ulusoy | **Student ID:** 40472 | **Track:** Full-Code Development

---

## 1. System Architecture

The UniTasker application follows a classic **Client-Server architecture** utilizing the REST paradigm for communication between the frontend and backend.

### High-Level Architecture
- **Client (Frontend)**: Developed using React.js. It acts as a Single Page Application (SPA) that communicates with the backend via HTTP RESTful APIs. It is responsible for rendering the UI, managing client-side state, and routing.
- **Server (Backend)**: Built with Node.js and Express. It exposes API endpoints, handles business logic, validates data, and securely authenticates users.
- **Database (Persistence Layer)**: SQLite is used to store user credentials, tasks, and system metadata.

> **Architecture Diagram** — see below:

![UniTasker System Architecture](docs/assets/architecture_diagram.png)

### Data Flow
1. User interacts with the React UI.
2. The UI sends an HTTP request (GET, POST, PUT, DELETE) to the Express API.
3. The Express router validates the JWT token via Auth Middleware.
4. The controller interacts with the SQLite database to fetch or mutate data.
5. A JSON response is returned to the client, which updates the UI accordingly.

---

## 2. Technology Overview

### Frontend Stack
| Technology | Version | Purpose |
|-----------|---------|---------|
| **React.js** | 18.x | Component-based UI framework |
| **Vite** | 8.x | Build tool with HMR |
| **Tailwind CSS** | 3.x | Utility-first styling |
| **React Router DOM** | 6.x | Client-side routing |
| **Axios** | 1.x | HTTP API requests |
| **Lucide React** | latest | Icon system |

### Backend Stack
| Technology | Version | Purpose |
|-----------|---------|---------|
| **Node.js** | 25.x | JavaScript runtime |
| **Express.js** | 5.x | REST API framework |
| **SQLite3** | 6.x | Embedded SQL database |
| **Bcrypt.js** | 3.x | Password hashing (salt: 10) |
| **JSON Web Tokens** | 9.x | Stateless authentication (24h expiry) |

### Architecture Decisions
- **SQLite** was chosen over PostgreSQL/MySQL for its zero-configuration setup and portability — ideal for academic projects and local demos.
- **JWT** authentication provides stateless, scalable session management.
- **React Context API** (ThemeContext, LanguageContext) was used for global state instead of Redux — keeping the codebase lightweight.

---

## 3. Data Model

The database consists of two primary tables: `users` and `tasks`.

### Entity Relationship Diagram

![UniTasker Entity Relationship Diagram](docs/assets/erd_diagram.png)

### Table: `users`
Stores user credentials and profile information.

| Column | Type | Constraints |
|--------|------|------------|
| `id` | INTEGER | Primary Key, Auto Increment |
| `full_name` | TEXT | NOT NULL |
| `email` | TEXT | UNIQUE, NOT NULL |
| `student_id` | TEXT | — |
| `username` | TEXT | UNIQUE |
| `password_hash` | TEXT | Bcrypt hashed |

### Table: `tasks`
Stores tasks created by users.

| Column | Type | Constraints |
|--------|------|------------|
| `id` | INTEGER | Primary Key, Auto Increment |
| `user_id` | INTEGER | Foreign Key → users.id |
| `title` | TEXT | NOT NULL |
| `description` | TEXT | Optional |
| `due_date` | TEXT | ISO 8601 format |
| `category` | TEXT | DEFAULT 'ASSIGNMENT' |
| `status` | TEXT | DEFAULT 'PENDING' |
| `created_at` | DATETIME | DEFAULT CURRENT_TIMESTAMP |

**Category values:** `ASSIGNMENT`, `EXAM`, `PROJECT`, `READING`  
**Status values:** `PENDING`, `IN_PROGRESS`, `COMPLETED`

---

## 4. API Endpoints

### Authentication Routes
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `POST` | `/api/auth/register` | ❌ None | Register a new user account |
| `POST` | `/api/auth/login` | ❌ None | Authenticate and receive a JWT token |

**Register Request Body:**
```json
{
  "fullName": "Ulas Ulusoy",
  "email": "ulas@university.edu",
  "studentId": "40472",
  "username": "ulas404",
  "password": "securepassword"
}
```

**Login Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "username": "ulas404",
  "fullName": "Ulas Ulusoy"
}
```

### Task Routes (All require Bearer Token)
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `GET` | `/api/tasks` | ✅ JWT | Retrieve all tasks for the logged-in user |
| `POST` | `/api/tasks` | ✅ JWT | Create a new task |
| `PUT` | `/api/tasks/:id` | ✅ JWT | Update task status |
| `DELETE` | `/api/tasks/:id` | ✅ JWT | Delete a task |

---

## 5. Application Features

| Feature | Status | Description |
|---------|--------|-------------|
| User Registration | ✅ | Full name, email, student ID, username, password |
| User Authentication | ✅ | JWT-based, 24h expiry, bcrypt password hashing |
| Task Management (CRUD) | ✅ | Create, read, update, delete tasks |
| Task Categories | ✅ | Assignment, Exam, Project, Reading |
| Task Status Tracking | ✅ | Pending → Completed with visual toggle |
| Overdue Detection | ✅ | Automatic detection with visual indicator |
| Courses Page | ✅ | Track courses with grades and credits |
| Schedule Page | ✅ | 7-day weekly calendar with events |
| Progress Analytics | ✅ | Stats, bar chart, category breakdown |
| Profile Management | ✅ | Editable personal and academic info |
| Dark / Light Theme | ✅ | Toggle via sidebar or Profile page |
| EN / PL Bilingual | ✅ | Real-time full translation toggle |

---

## 6. Installation & Setup

### Prerequisites
- Node.js v18+ (download at [nodejs.org](https://nodejs.org))
- Git

### Installation Steps

```bash
# 1. Clone the repository
git clone <repository-url>
cd unitasker

# 2. Install backend dependencies
cd backend
npm install

# 3. Install frontend dependencies
cd ../frontend
npm install
```

### Running the Application

**Option A — Double-click (Windows):**
1. Double-click `run_backend.bat` (keep the window open)
2. Double-click `run_frontend.bat`
3. Open browser at `http://localhost:5173`

**Option B — Terminal:**
```bash
# Terminal 1 — Backend
cd backend
node server.js

# Terminal 2 — Frontend
cd frontend
npm run dev
```

### Default Test Account
```
Username: ulas
Password: Test1234
```

---

## 7. Project Structure

```
unitasker/
├── backend/
│   ├── routes/
│   │   ├── auth.js          # Registration & login endpoints
│   │   └── tasks.js         # Task CRUD endpoints
│   ├── database.js          # SQLite schema & connection
│   ├── server.js            # Express app entry point
│   └── seed.js              # Test user seeder
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Login.jsx    # Authentication page
│   │   │   ├── Register.jsx # Registration page
│   │   │   ├── Dashboard.jsx# Main task management
│   │   │   └── Sidebar.jsx  # Shared navigation
│   │   ├── pages/
│   │   │   ├── Courses.jsx  # Course tracking
│   │   │   ├── Schedule.jsx # Weekly calendar
│   │   │   ├── Progress.jsx # Analytics dashboard
│   │   │   └── Profile.jsx  # User preferences
│   │   ├── contexts/
│   │   │   ├── ThemeContext.jsx    # Dark/Light mode
│   │   │   └── LanguageContext.jsx # EN/PL translations
│   │   └── App.jsx          # Router & route guards
│   └── package.json
├── docs/
│   └── assets/
│       └── erd_diagram.png  # Entity Relationship Diagram
├── README.md
├── DOCUMENTATION.md
├── PROJECT_PLAN.md
└── PRESENTATION.md
```
