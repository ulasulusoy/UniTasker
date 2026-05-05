# UniTasker — Final Project Presentation

**Student Name**: Ulas Ulusoy  
**Student ID**: 40472  
**Track**: Full-Code Development Track  
**Date**: April 2026

---

## Slide 1: Introduction

- **Project Name**: UniTasker — Student Task & Study Planner
- **Objective**: Provide university students with a dedicated, professional web application to manage tasks, assignments, study schedules, and academic progress.
- **Problem Addressed**: Students juggle multiple deadlines across different courses. Existing tools are either too complex (Jira) or too generic (notes apps). UniTasker is purpose-built for academic life.
- **Target Audience**: University Students

---

## Slide 2: Technology Stack — Full-Code Track

| Layer | Technology | Reason |
|-------|-----------|--------|
| Frontend | React.js 18 + Vite | Fast SPA, component-based |
| Styling | Tailwind CSS | Modern, responsive, dark mode |
| Backend | Node.js + Express.js | RESTful API, lightweight |
| Database | SQLite | Zero-config, portable, SQL-compliant |
| Security | JWT + Bcrypt.js | Stateless auth, secure passwords |
| Routing | React Router DOM | Client-side navigation |
| HTTP Client | Axios | API communication |

---

## Slide 3: System Architecture

*(See architecture_diagram.png — Client-Server REST model)*

- **Client (React SPA)**: Single Page Application, handles UI state, routing, and rendering
- **API Layer (Express)**: Validates JWT tokens, routes requests to controllers
- **Business Logic**: Auth Controller, Tasks Controller, Middleware
- **Database (SQLite)**: Persistent storage for users and tasks

**Data Flow**: User → React UI → HTTP Request → JWT Middleware → Controller → SQLite → JSON Response → UI Update

---

## Slide 4: Data Model & Database Design

*(See erd_diagram.png — Entity Relationship Diagram)*

- **users table**: `id`, `full_name`, `email`, `student_id`, `username`, `password_hash`
- **tasks table**: `id`, `user_id (FK)`, `title`, `description`, `category`, `due_date`, `status`, `created_at`
- **Relationship**: One-to-Many — one user can own many tasks
- **Security**: Passwords hashed with Bcrypt (salt rounds: 10), JWT tokens expire in 24h

---

## Slide 5: Application Features

### Authentication System
- Full registration with name, email, student ID, username, password
- JWT-based login with bcrypt password verification
- Protected routes — unauthorized users are redirected

### Dashboard
- Real-time task statistics (total, completed, pending, completion rate %)
- Animated progress bar
- Category-tagged tasks (Assignment, Exam, Project, Reading)
- Overdue detection with visual indicator

### Additional Pages
- **Courses** — Track enrolled courses with grades and ECTS credits
- **Schedule** — 7-day weekly calendar with lecture/lab/study events
- **Progress** — Analytics with bar chart and category breakdown
- **Profile** — Editable personal info, theme and language preferences

---

## Slide 6: Advanced Features

### Dark / Light Theme
- Implemented via React Context API (ThemeContext)
- Persisted in localStorage — remembers user preference across sessions

### Bilingual Support (EN / PL)
- Full English–Polish real-time translation
- Implemented via LanguageContext with 100+ translated strings
- Instant toggle — no page reload required

### UI/UX Design
- Dark-mode first design with glassmorphism effects
- Animated floating orbs, gradient buttons, smooth transitions
- Responsive layout with sticky sidebar navigation

---

## Slide 7: Agile Development Process

| Sprint | Weeks | Focus |
|--------|-------|-------|
| Sprint 1 | 1–3 | Requirements, Architecture, Planning |
| Sprint 2 | 4–6 | Backend API, Database, Authentication |
| Sprint 3 | 7–9 | Frontend UI, React Router, Dashboard |
| Sprint 4 | 10–12 | Testing, New Pages, Documentation, Presentation |

- **23 Git commits** spanning February to April 2026
- Weekly sprint reviews and retrospectives
- Backlog maintained in `PROJECT_PLAN.md`

---

## Slide 8: Live Demo Flow

1. **Open** `http://localhost:5173`
2. **Register** — Full name, email, student ID, username, password
3. **Login** — Redirected to Dashboard with personalized greeting
4. **Add Tasks** — Assignment, Exam, Project, Reading categories
5. **Navigate** — Courses → Schedule → Progress → Profile
6. **Toggle Language** — Switch to Polish (PL) in real-time
7. **Toggle Theme** — Switch to Light Mode

---

## Slide 9: Challenges & Solutions

| Challenge | Solution |
|-----------|----------|
| JWT redirect bug after login | Replaced `window.location.href` with React Router `useNavigate` |
| Turkish characters in file paths | Used `%~dp0` relative paths in .bat scripts |
| Dark mode consistency across pages | Centralized ThemeContext with CSS custom properties |
| Multilingual state management | React Context + localStorage persistence |
| Database portability | SQLite (no server setup required) |

---

## Slide 10: Conclusion

### What Was Built
A full-stack, production-quality web application with:
- ✅ Secure JWT authentication system
- ✅ Complete task CRUD with categories and due dates
- ✅ 5 fully functional pages (Dashboard, Courses, Schedule, Progress, Profile)
- ✅ Dark/Light theme toggle
- ✅ English/Polish bilingual support
- ✅ Professional UI with animations and glassmorphism

### Skills Demonstrated
Software architecture design · REST API development · React state management · Database design · UI/UX design · Agile methodology · Git version control

---

*UniTasker © 2026 — Ulas Ulusoy (ID: 40472)*
