# OpsDesk frontend integration

This is an overlay for the existing Vite React frontend, not a standalone MERN project.
Extract it INTO ~/opsdesk/frontend, replacing matching starter files.
The existing package.json, package-lock.json, main.jsx, node_modules and backend remain unchanged.

Requirements: Node.js 20.20.2, existing React, Axios, Lucide React and Vite 6 dependencies.

## Run

Keep the backend running on port 5000, then from ~/opsdesk/frontend:

    npm run build
    npm run lint
    npm run dev

Open the local URL printed by Vite (usually http://localhost:5173).
The Vite development proxy forwards /api to localhost:5000. A production deployment
would need a properly configured reverse proxy or backend serving the built frontend.

## Verify

    node scripts/api-smoke.mjs

This tests a running API using a temporary incident and attempts to remove it afterward.
It does not access the MongoDB connection string. Run it against your development database.

In the browser, manually verify:
- Create an incident and observe the total and status count increase.
- Edit the same incident to Resolved; reload to verify persistence.
- Search its title; filter by priority and status; clear the filters.
- Try creating an incident with an empty or short title; it should be rejected.
- Cancel a deletion, then confirm deletion of a test record.
- Confirm the count changes and that empty results are handled.
- Resize the browser to check the mobile layout.

## Architecture

App.jsx coordinates API calls, page/filter state and mutations. Components render statistics,
filters, table and create/edit form. api/incidents.js centralizes Axios requests.
constants.js contains form validation and shared values. MongoDB remains behind the Express API.

## Limitations

This single-workspace demo has no authentication, authorization or activity history.
Assignees are plain text. It is intended for local development, not public production use.
Statistics are global, not scoped to table filters. Deletion requires confirmation.
The frontend uses a Vite development proxy; production hosting is not configured.

## Development attribution

This frontend overlay was prepared with ChatGPT, not Code0. Document only the actual
Code0 activities performed in VS Code: project structure review, backend implementation
and schema/ES module debugging. Verify the overlay yourself before submission.
