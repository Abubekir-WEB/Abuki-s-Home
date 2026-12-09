# Abuki's Home

Abuki's Home is a full-stack social media application inspired by a modern microblogging platform. It includes account registration and login, posts and media uploads, likes and comments, profile management, following, trending topics, notifications, conversations, and real-time chat.

## Tech Stack

**Frontend**
- React 19
- Vite
- React Router
- Axios
- Socket.IO Client
- Lucide React
- React Toastify
- Vitest and Testing Library

**Backend**
- Node.js
- Express 5
- MySQL
- JWT authentication
- bcrypt password hashing
- Socket.IO
- Multer
- express-rate-limit

**Testing and tooling**
- Playwright
- Artillery
- ESLint

## Features

- Create an account and sign in
- Publish text posts with optional uploaded media
- Like, view, and comment on posts
- Follow and unfollow users
- View personalized and following feeds
- Browse profiles and update profile details and pictures
- Discover trending topics and recommendations
- Send and receive real-time messages and notifications
- View conversations and unread activity

## Project Structure

```text
Abuki's Home/
├── frontend/               # React and Vite client
│   ├── src/
│   │   ├── component/      # Pages and UI components
│   │   ├── App.jsx
│   │   ├── Routing.jsx
│   │   └── socket.jsx
│   └── package.json
├── backend/                # Express API and Socket.IO server
│   ├── Routes/
│   ├── controller/
│   ├── middleware/
│   ├── db/
│   ├── uploads/
│   └── server.js
├── tests/                  # Playwright end-to-end tests
├── playwright.config.ts
└── package.json
```

## Prerequisites

Install the following before running the project:

- [Node.js](https://nodejs.org/) 20 or newer
- npm
- A local or remote MySQL server

The repository does not currently include a database migration or schema file. MySQL must already contain the tables and columns used by the backend, including `userregister`.

## Installation

Clone the repository and install dependencies for the frontend and backend.

```powershell
git clone https://github.com/Abubekir-WEB/Abuki-s-Home.git
cd "Abuki-s-Home"

cd frontend
npm install

cd ..\backend
npm install

cd ..
npm install
```

## Database Configuration

The backend currently defines its MySQL connection in `backend/db/dbConnection.js`.

Update the following values for your MySQL environment:

```js
host: "localhost",
user: "your_mysql_user",
database: "twitter_clone",
password: "your_mysql_password"
```

Create the required database and tables before starting the application.

## Environment Variables

Create `backend/.env` based on `backend/.env.example`, or add the variables directly.

```dotenv
JWT_SECRET_KEY=replace_with_a_long_random_secret
NEWSDATA_API_KEY=replace_with_your_newsdata_api_key

# Optional: credentials used by the backend Artillery load test
TEST_EMAIL=
TEST_PASSWORD=
```

`JWT_SECRET_KEY` is required for login and authenticated API routes. `NEWSDATA_API_KEY` is used for the news endpoint. Keep real secrets out of source control.

## Running the Application

Start the backend in one terminal:

```powershell
cd backend
node server.js
```

The API and Socket.IO server run at:

- API: `http://localhost:4000`
- Upload directory: `http://localhost:4000/uploads`

Start the frontend in a second terminal:

```powershell
cd frontend
npm run dev
```

Open `http://localhost:5173` in your browser.

## API Overview

The Express API is mounted under `/user`.

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/user/signup` | Register a user |
| POST | `/user/login` | Log in and receive a JWT |
| GET | `/user/getFile` | Get posts and uploaded media |
| POST | `/user/upload` | Upload a post and media file |
| GET | `/user/profile/:userid` | Get a user profile |
| PUT | `/user/profile` | Update the authenticated user's profile |
| PUT | `/user/profile/picture` | Upload a profile picture |
| POST | `/user/follow` | Follow a user |
| DELETE | `/user/follow/:userid` | Unfollow a user |
| GET | `/user/following-feed` | Get posts from followed users |
| POST | `/user/posts/:postId/like` | Like a post |
| DELETE | `/user/posts/:postId/like` | Unlike a post |
| POST | `/user/posts/:postId/view` | Record a view |
| POST | `/user/posts/:postId/comments` | Add a comment |
| GET | `/user/posts/:postId/comments` | Get comments |
| GET | `/user/conversations` | List conversations |
| GET | `/user/messages/:userid` | Get messages with a user |
| GET | `/user/trending` | Get trending topics |
| GET | `/user/news` | Get news |

Authenticated endpoints expect a bearer token in the `Authorization` header:

```text
Authorization: Bearer <token>
```

## Testing

From the repository root, run the Playwright suite:

```powershell
npx playwright test
```

The Playwright configuration starts the Vite frontend automatically on `http://127.0.0.1:5173`. The backend must also be running for tests that call API endpoints.

Run a specific browser project:

```powershell
npx playwright test --project=chromium
```

Open the latest HTML report:

```powershell
npx playwright show-report
```

## Load Testing

Set `TEST_EMAIL` and `TEST_PASSWORD` in `backend/.env`, then run the authentication load test from the repository root:

```powershell
npx artillery run backend/load-test.yml
```

The chat socket load test can be run with:

```powershell
npx artillery run tests/chat-load.yml
```

Both services must be running and test accounts should be dedicated to local testing.

## Build

Create a production build of the frontend:

```powershell
cd frontend
npm run build
```

The build output is generated in `frontend/dist`.

## Development Notes

- The frontend and backend currently use fixed localhost URLs; review those values before deploying or changing ports.
- The backend listens on port `4000`, and Socket.IO allows the frontend origin `http://localhost:5173`.
- Uploaded files are stored in `backend/uploads` and served through `/uploads`.
- Login uses a rate limiter and JWT authentication with a seven-day token expiration.
