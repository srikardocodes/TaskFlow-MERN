 
# TaskFlow - MERN Task Management Application

## Project Description

TaskFlow is a full-stack task management application developed using the MERN stack.

It allows users to register, log in, create tasks, update tasks, track task progress and delete tasks.

This project was developed as part of the Software Developer Intern technical assessment for Frigga Cloud.

## Features

- User registration and login
- JWT authentication
- Secure user-specific task management
- Create new tasks
- View all personal tasks
- Edit existing tasks
- Delete tasks
- Task priority management
- Task status tracking
- Dashboard statistics
- Responsive user interface

## Technologies Used

### Frontend
- React.js
- Vite
- Axios
- React Router DOM
- CSS

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token
- bcrypt (if used in your authentication implementation)

## Project Architecture

Tensorflow/
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── index.css
│   └── package.json
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
└── README.md

## Installation and Setup

### 1. Clone the repository

git clone YOUR_GITHUB_REPOSITORY_URL

### 2. Install backend dependencies

cd server
npm install

### 3. Configure environment variables

Create a .env file inside the server folder.

Add the variables required by your backend:

PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key

Never share your actual environment variables publicly.

### 4. Start backend

npm start

### 5. Install frontend dependencies

Open another terminal:

cd client
npm install

### 6. Start frontend

npm run dev

Open http://localhost:5173 in your browser.

## API Endpoints

### Authentication

POST /api/auth/register
POST /api/auth/login

### Tasks

POST /api/tasks
GET /api/tasks
PUT /api/tasks/:id
DELETE /api/tasks/:id

Task endpoints require a valid JWT token.

## Testing

The following workflows were manually tested:

- User registration
- User login
- JWT authentication
- Task creation
- Task retrieval
- Task editing
- Task deletion
- Dashboard statistics
- Logout
- Data persistence after browser refresh

## AI Development Experience

Code0 VS Code Extension was used during development to assist with selected development activities.

Specific activities, prompts, independent verification and outcomes are documented below.

[Complete this section with your actual Code0 usage.]

## Known Limitations

- The application currently runs locally.
- Deployment and production hosting may be added later.
- Automated test coverage can be expanded.

## Author

Poloju Srikar

## Application Screenshots

### Login Page
![Login](screenshots/login.png)

### Registration Page
![Register](screenshots/register.png)

### Dashboard
![Dashboard](screenshots/dashboard.png)

### Task Management
![Tasks](screenshots/tasks.png)