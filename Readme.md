# To-Do App — Backend

REST API for a MERN task management application, built with Node.js, Express.js and MongoDB. The backend handles authentication, task management, filtering, search and pagination.

## Features

- User registration and login with JWT authentication
- Create, view, update and delete tasks
- Personal and Professional task categories
- Mark tasks as completed or pending
- Clear completed tasks
- Search tasks by title and filter by category
- Server-side pagination
- Dashboard task statistics

## Prerequisites

- Node.js (an active LTS version compatible with this project)
- npm
- MongoDB (local installation or a MongoDB Atlas cluster)
- Git

## Getting Started

### 1. Navigate to the backend

Clone the project repository and open its backend directory in a terminal:

```bash
cd backend
```

If you are already inside the backend directory, skip this step.

### 2. Install dependencies

```bash
npm install
```

If the repository includes a committed `package-lock.json`, you can use `npm ci` instead for a reproducible installation.

### 3. Configure environment variables

Create a `.env` file in the backend directory. If an `.env.example` file is included, copy it first.

macOS / Linux / Git Bash:

```bash
cp .env.example .env
```

Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

Example configuration:

```dotenv
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/todo_app
JWT_SECRET=replace_with_a_secure_random_secret
CLIENT_URL=http://localhost:5173
```

| Variable | Description |
| --- | --- |
| `PORT` | Port on which the backend server runs. |
| `MONGO_URI` | MongoDB connection string. |
| `JWT_SECRET` | Secret used to sign and verify JWTs. |
| `CLIENT_URL` | Allowed frontend origin for CORS. |

Use the exact environment variable names defined in the backend configuration. The names and ports above are examples. For MongoDB Atlas, use your cluster connection string and configure database access and network access for your development environment.

Generate a random JWT secret using:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Copy the generated value into `JWT_SECRET`. Never commit the actual `.env` file, database credentials or JWT secret.

### 4. Start the backend

Ensure MongoDB is running or your Atlas cluster is reachable.

Check the available scripts in `package.json`:

```bash
npm run
```

If a `dev` script is configured, start the development server:

```bash
npm run dev
```

If a `start` script is configured, you can also run:

```bash
npm start
```

With the example port, the server is available at:

```text
http://localhost:5000
```

### 5. Connect the frontend

Set the frontend API base URL to match the backend's configured address. For example:

```dotenv
VITE_API_URL=http://localhost:5000/api
```

Use the variable name expected by the frontend Axios configuration and restart the frontend after changing its environment variables.

## API Usage

Example API base URL:

```text
http://localhost:5000/api
```

Task list endpoint:

```http
GET /api/tasks
```

Example paginated request with filters:

```text
GET /api/tasks?isPaginated=true&page=1&limit=5&category=Personal&search=meeting
```

| Query parameter | Description |
| --- | --- |
| `isPaginated` | Set to `true` for paginated results or `false` for the board view. |
| `page` | Page number, starting from 1. |
| `limit` | Number of tasks per page. |
| `category` | Optional category: `Personal` or `Professional`. |
| `search` | Optional task title search term. |

Omit `category` to retrieve tasks across all categories. Omit `search` to retrieve tasks without a title search filter.

For protected API requests, include your valid JWT if the backend uses Bearer token authentication:

```http
Authorization: Bearer <access_token>
```

Use `Content-Type: application/json` for requests containing JSON bodies. Refer to the backend route definitions for the exact authentication and remaining task endpoint paths, HTTP methods and request bodies.

## Troubleshooting

| Issue | Suggested check |
| --- | --- |
| MongoDB connection fails | Verify the connection string, database availability and Atlas network permissions. |
| Port already in use | Stop the conflicting process or configure a different port and update the frontend API URL. |
| CORS error | Ensure the allowed frontend origin matches the URL from which the frontend is running. |
| 401 Unauthorized | Log in again and verify that the request includes a valid token. |
| Search or pagination does not work | Confirm that the frontend sends query parameters and that the backend validates and applies them. |

## Security and Version Control

- Keep `.env`, local credentials and `node_modules/` out of Git.
- Commit `.env.example` with placeholder values only.
- Commit `package-lock.json` for consistent dependency installation.
- Use a strong JWT secret and keep it private.

## Author

Syed Shaheer Aamir
