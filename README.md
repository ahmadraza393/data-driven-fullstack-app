# Data-Driven Full Stack Web Application

A scalable **full-stack web application** integrating MongoDB, Express.js, React.js, Node.js, Tailwind CSS. Features include authentication, CRUD operations, dashboard statistics, dark mode, and responsive UI.


## Features

- User Registration & Login (JWT authentication)
- Dashboard with total/completed/pending items
- CRUD for items (create, read, update, delete)
- Complete/Undo item functionality
- Responsive Tailwind CSS UI
- Dark/Light mode toggle
- Loading & error alerts

---

## Technologies

- **Backend:** Node.js, Express.js, MongoDB, Mongoose, JWT
- **Frontend:** React.js, Tailwind CSS, Axios, React Router DOM

---

## Setup Instructions

### Backend

1. Navigate to backend folder:
cd backend

2. Install dependencies:
npm install

3. Create `.env` file backend/.env with:
PORT=5000
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_secret_key

4. Run backend server:
npm run dev

Server will run at `http://localhost:5000`.

### Frontend

1. Navigate to frontend folder:
cd frontend

2. Install dependencies:
npm install

3. Run frontend:
npm run dev

Frontend will run at http://localhost:5173 (Vite default port).

## Notes

- Ensure backend is running before using frontend.
- Login/Register to access dashboard and items.
- Use JWT token stored in localStorage for authenticated API requests.
- Dark mode toggle available in header.

## Folder Structure

project-root/
├── backend/        # Node.js + Express API
└── frontend/       # React.js + Tailwind CSS UI
