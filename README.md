# OpsDesk — Incident Management System

OpsDesk is a full-stack MERN application designed to help IT and operations teams track, prioritize, assign and resolve technical incidents from a centralized dashboard.

Developed as part of the Software Developer Intern technical assessment for Frigga Cloud Labs.

## Problem Statement

Technical incidents can become difficult to manage when information is scattered across messages, spreadsheets and separate communication channels. OpsDesk provides a centralized interface for recording incidents, monitoring their status and tracking resolution progress.

## Features

- Dashboard displaying incident statistics.
- Create, retrieve, update and delete incidents.
- Four priority levels: Low, Medium, High and Critical.
- Three incident statuses: Open, In Progress and Resolved.
- Incident assignment to team members.
- Search by title or description.
- Priority and status filtering.
- Server-side pagination.
- Client-side and server-side validation.
- Centralized backend error handling.
- Persistent MongoDB storage.
- Responsive React interface.
- Automatic creation and modification timestamps.

## Technology Stack

| Layer | Technologies |
|-------|--------------|
| Frontend | React, Vite, CSS, Lucide React |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| API Integration | Axios, REST API |
| Testing | Node.js, Fetch API, Assertions, ESLint |
| Development Tools | VS Code, Git, GitHub, Code0 |

## Application Architecture

```mermaid
flowchart LR
    A[React Frontend] -->|HTTP Requests via Axios| B[Express REST API]
    B --> C[Controllers and Validation]
    C --> D[Mongoose Model]
    D --> E[(MongoDB Atlas)]
    E --> D
    D --> C
    C --> B
    B -->|JSON Response| A
```

The application separates presentation, API handling, business logic and database operations.

### Project Structure

```text
opsdesk/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   └── index.js
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── constants.js
│   │   ├── App.jsx
│   │   └── App.css
│   ├── scripts/
│   │   └── api-smoke.mjs
│   ├── vite.config.js
│   └── package.json
├── screenshots/
├── .gitignore
└── README.md
```

## REST API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/health | Server health check |
| GET | /api/incidents | List, search and filter incidents |
| GET | /api/incidents/stats | Dashboard statistics |
| GET | /api/incidents/:id | Retrieve an incident |
| POST | /api/incidents | Create an incident |
| PATCH | /api/incidents/:id | Update an incident |
| DELETE | /api/incidents/:id | Delete an incident |

The incident list supports search, priority, status, page and limit query parameters.

## Setup and Installation

### Prerequisites

- Node.js 20.20.2 or a compatible version
- npm
- MongoDB Atlas account or local MongoDB instance
- Git

### Backend Setup

Navigate to the backend directory:

```bash
cd backend
npm ci
cp .env.example .env
```

Configure the environment variables in `.env`:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
```

Start the backend:

```bash
npm run dev
```

The API runs at http://localhost:5000.

### Frontend Setup

Open a separate terminal from the project root:

```bash
cd frontend
npm ci
npm run dev
```

Open http://localhost:5173 in your browser.

The Vite development proxy forwards API requests to the Express backend.

## Testing and Debugging

Run the automated API smoke tests while the backend is running:

```bash
cd frontend
node scripts/api-smoke.mjs
```

### Test Results

| Test Case | Result |
|-----------|--------|
| Health API | Passed |
| Incident creation and timestamps | Passed |
| Retrieve saved incident | Passed |
| Search and filters | Passed |
| Update and persistence | Passed |
| Dashboard statistics | Passed |
| Invalid title validation | Passed |
| Invalid MongoDB ID validation | Passed |
| Incident deletion and verification | Passed |

All nine automated API checks passed.

The smoke test creates its own temporary incident and attempts to remove it after testing.

### Frontend Code Quality

```bash
npm run lint
npm run build
```

ESLint completed without errors, and the production frontend build was successful.

## Screenshots

### Incident Dashboard

![OpsDesk Dashboard](screenshots/dashboard.png)

### Incident Creation Form

![Incident Form](screenshots/incident-form.png)

### Successful Incident Creation

![Incident Created](screenshots/incident-created.png)

### Automated API Tests

![API Test Results](screenshots/api-tests.png)

The incidents and assignee names shown in the screenshots are fictional demonstration data.

## AI Development Experience — Code0

I used the Code0 VS Code extension during the planning, backend implementation and debugging stages of this project. I reviewed its suggestions and independently tested the resulting application rather than accepting generated code without verification.

### Activity 1: Application Planning and Architecture

Code0 inspected the initialized backend and frontend directories, reviewed the installed dependencies and recommended a modular MERN architecture.

I independently evaluated the proposed directory responsibilities and simplified the architecture to suit the scope of the assessment. I excluded unnecessary authentication, global context and separate user management.

Outcome: A maintainable project structure with separate models, controllers, routes, middleware and React components.

### Activity 2: Backend API and Database Implementation

I used Code0 to assist with the creation of the Mongoose incident model, Express routes, controllers, request validation, MongoDB integration and dashboard statistics.

I configured MongoDB Atlas and independently tested the API endpoints using curl. I verified HTTP response codes, record creation, retrieval, updates, filtering and invalid-input handling.

Outcome: A functional REST API integrated with MongoDB Atlas.

### Activity 3: Debugging Mongoose and ES Module Configuration

During initial server startup, the application crashed because the timestamps option had been incorrectly placed inside the Mongoose schema field definitions. The backend also displayed a module-type warning.

I provided the terminal error to Code0 and asked it to inspect the relevant files. Code0 moved timestamps into the schema options and added the ES module declaration to package.json.

I restarted the server, verified the database connection and checked that createdAt and updatedAt were generated correctly.

Outcome: The startup error was resolved, and the backend successfully connected to MongoDB.

### Additional AI Assistance

After reaching the OpenRouter free-model request limit while using Code0, I used ChatGPT to assist with the remaining React frontend implementation and automated API smoke tests.

I integrated the frontend with the existing backend and verified the results by running the application, executing the automated tests, checking ESLint and building the frontend.

## Known Limitations

- Authentication and role-based access control are not implemented.
- Assignees are stored as text rather than separate user accounts.
- Incident activity history is not currently maintained.
- The application is configured for local development and has not been deployed publicly.
- Production hosting would require additional security and deployment configuration.

## Future Improvements

- User authentication and access control.
- Incident activity and audit history.
- Team management.
- Incident notifications.
- Production deployment.

## Author

Raja Rajeshwari Reddy M.

B.Tech — Computer Science and Engineering
