

# Full Stack MERN Project

A full-stack MERN (MongoDB, Express, React, Node.js) application with **user authentication**, **project management**, and **task tracking**.  
The frontend is styled with **TailwindCSS**, and the backend is powered by **Express + MongoDB + JWT**.

---

## 📂 Project Structure
fullstack/
├── backend/ # Express API (Auth, Projects, Tasks)
└── frontend/ # React + Tailwind client


## 🚀 Getting Started

### Backend Setup
```bash
cd backend
npm install
npm start
Create a .env file inside backend/:

PORT=5000
MONGO_URI=mongodb://localhost:27017/svaraai
JWT_SECRET=your_secret_key
Frontend Setup
bash
Copy code
cd frontend
npm install
npm start


🔑 Features

User Signup/Login with JWT authentication

Protected routes for projects and tasks

CRUD operations for Projects (create, list, delete)

CRUD operations for Tasks (create, update, delete, filter by project)

Modern, responsive UI with TailwindCSS

📡 API Endpoints

Auth Routes (/api/auth)
POST /signup → Register a new user

POST /login → Login user and return JWT

Project Routes (/api/projects) (protected)
POST / → Create a new project

GET / → Get all projects for logged-in user

DELETE /:id → Delete a project

Task Routes (/api/tasks) (protected)
POST / → Create a new task

PUT /:id → Update a task

DELETE /:id → Delete a task

GET /project/:projectId → Get tasks by project (with filters for status, priority, deadline, pagination)

🎥 Demo
The demo video (2–3 minutes) shows:

User signup & login

Creating a project

Adding and managing tasks

Viewing projects and tasks in the UI

🛠 Tech Stack
Frontend: React, TailwindCSS, React Router

Backend: Node.js, Express.js, MongoDB, JWT

Database: MongoDB