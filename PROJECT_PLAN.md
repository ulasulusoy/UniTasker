# Project Management Plan (Agile/Scrum)

This document serves as the project management tracker, simulating a Jira or GitHub Projects backlog. The project is managed by a single developer acting across all roles.

## Developer Roles
- **Project Manager**: Ulas Ulusoy
- **Backend Developer**: Ulas Ulusoy
- **Frontend Developer**: Ulas Ulusoy
- **Database Specialist**: Ulas Ulusoy
- **QA & Documentation Manager**: Ulas Ulusoy

## Product Backlog

| ID  | User Story | Status | Priority |
|---|---|---|---|
| US-01 | As a student, I want to create an account so that my tasks are saved securely. | Done | High |
| US-02 | As a user, I want to log in to access my personal dashboard. | Done | High |
| US-03 | As a user, I want to add a new task with a title and due date. | Done | High |
| US-04 | As a user, I want to view a list of all my pending tasks. | Done | High |
| US-05 | As a user, I want to mark a task as completed when I finish it. | Done | Medium |
| US-06 | As a user, I want to delete tasks that are no longer relevant. | Done | Medium |

## Sprint Cycles (Simulated 12 Weeks)

### Sprint 1: Planning & Setup (Weeks 1-4)
- **Goal**: Define project scope, select technologies, setup repositories, and design the initial architecture.
- **Tasks**:
  - [x] Identify user problem and define MVP.
  - [x] Create project backlog and user stories.
  - [x] Design system architecture and data model.
  - [x] Initialize Git repository and setup backend/frontend skeleton.

### Sprint 2: Core Infrastructure (Weeks 5-8)
- **Goal**: Implement the database schema and core API endpoints. Develop the basic UI.
- **Tasks**:
  - [x] Set up SQLite database.
  - [x] Create API endpoints for Tasks (CRUD).
  - [x] Build React components for Dashboard.
  - [x] Connect frontend React app to backend Node.js API.

### Sprint 3: Authentication & Polish (Weeks 9-10)
- **Goal**: Implement secure user login, registration, and improve UI UX.
- **Tasks**:
  - [x] Implement JWT Authentication on backend.
  - [x] Create Login/Register views on frontend.
  - [x] Protect API routes and React routes based on Auth state.
  - [x] Style application using Tailwind CSS to look professional.

### Sprint 4: QA & Finalization (Weeks 11-12)
- **Goal**: Test application thoroughly, finalize documentation, and prepare presentation.
- **Tasks**:
  - [x] Perform end-to-end testing of features.
  - [x] Write `README.md` and `DOCUMENTATION.md`.
  - [x] Prepare `PRESENTATION.md` for final grading.
  - [x] Ensure commit history reflects consistent activity.
