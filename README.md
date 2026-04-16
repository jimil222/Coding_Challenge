# Store Rating App

This project is a full-stack Store Rating application with role-based access.

## Tech Stack

- Frontend: React, Vite, Tailwind CSS, React Router, Axios, React Toastify, Lucide Icons
- Backend: Node.js, Express, Sequelize, MySQL, JWT, Bcrypt

## Project Structure

```text
coding_challenge/
  client/   # React frontend
  server/   # Express backend
```

## Prerequisites

- Node.js 18+
- npm
- MySQL database

## Backend Setup

1. Open terminal in `server` folder.
2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file in `server` with values similar to:

```env
PORT=5000
JWT_SECRET=your_jwt_secret
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=store_rating
DB_PORT=3306
ADMIN_NAME=Your_admin_Name
ADMIN_EMAIL=Admin_Email
ADMIN_PASSWORD=Admin_Password
```

4. Start backend:

```bash
node server.js
```

## Frontend Setup

1. Open terminal in `client` folder.
2. Install dependencies:

```bash
npm install
```

3. Start frontend:

```bash
npm run dev
```

4. Open the URL shown by Vite (usually `http://localhost:5173`).

## Authentication and Roles

The app supports three roles:

- ADMIN
- OWNER
- USER

Protected routes are handled in the frontend and backend middleware.

## Main Frontend Routes

- `/` - Landing page
- `/login` - Login page
- `/signup` or `/register` - Signup page
- `/admin` - Admin dashboard
- `/owner` - Owner dashboard
- `/user` - User dashboard
- `/update-password` - Update password page
