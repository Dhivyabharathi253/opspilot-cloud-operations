# OpsPilot – Cloud Operations Management Platform

OpsPilot is a MERN-stack web application for managing cloud operations records, including services, incidents, deployments, and dashboard summaries.

## Features

- User registration and login with JWT authentication.
- Protected application pages.
- Service management: create, view, update, and delete services.
- Incident management.
- Deployment management.
- Dashboard with operational summary metrics.
- MongoDB persistence.
- Backend validation and error handling.
- Login rate limiting and user-scoped resource operations.

**Note:** Dashboard metrics summarize application records. Live cloud-provider infrastructure telemetry is not connected.

## Technology Stack

- Frontend: React, Vite, JavaScript, Axios
- Backend: Node.js, Express
- Database: MongoDB with Mongoose
- Authentication: JSON Web Tokens (JWT)
- Testing: Node.js test runner

## Project Structure

```text
opspilot-cloud-operations/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── test/
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   └── services/
│   └── package.json
├── screenshots/
├── code0evidence/
└── README.md
```

## Setup and Installation

### Prerequisites

- Node.js and npm
- MongoDB database (local or MongoDB Atlas)
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Dhivyabharathi253/opspilot-cloud-operations.git
cd opspilot-cloud-operations
```

### 2. Configure the backend

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory and configure the MongoDB connection string, JWT secret, and server port using the environment variable names expected by the backend source code.

Do not commit `.env` or expose database credentials or JWT secrets.

### 3. Start the backend

```bash
npm start
```

Use the start script defined in `backend/package.json`.

### 4. Configure and start the frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local Vite URL shown in the terminal, usually:

`http://localhost:5173`

Ensure the frontend API base URL points to the running backend.

## Backend Tests

From the project root, run:

```bash
npm test --prefix backend
```

Latest verification: **5 tests passed, 0 failed**.

The tests cover ownership filtering, validation responses, login rate limiting, and error handling.

## Frontend Production Build

From the frontend directory:

```bash
npm run build
```

The production build completed successfully during development. Vite reported a bundle-size warning for a JavaScript chunk larger than 500 KB.

## Screenshots

Application screenshots are available in the `screenshots/` folder.

## Code0 AI-Assisted Development

Code0 was used during development for backend security review, focused security improvements, test assistance, and frontend architecture review.

The `code0evidence/` folder contains screenshots of the Code0 reviews, completed work, test results, and frontend build verification. The `code0-activities.md` file describes the development activities.

All generated changes and recommendations were reviewed and independently verified through code inspection, backend tests, and frontend build checks.

## Future Improvements

- Connect live cloud-provider monitoring and telemetry.
- Introduce a shared rate-limit store for multi-instance deployments.
- Expand automated tests for authentication and resource authorization.
- Improve frontend loading, error, and empty states.
- Optimize frontend bundle size.

## Repository

[OpsPilot – GitHub](https://github.com/Dhivyabharathi253/opspilot-cloud-operations)

## Project

**OpsPilot – Cloud Operations Management Platform**
