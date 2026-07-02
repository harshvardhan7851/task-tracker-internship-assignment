# Task Tracker (MERN Stack)

A full-stack Task Tracker web application built using MongoDB, Express.js, React.js, and Node.js.

## Features
- Create, Read, Update, and Delete tasks.
- Mark tasks as pending or completed.
- Filter tasks by status (All, Pending, Completed).
- Sort tasks by creation date or due date.
- Responsive, modern UI using Tailwind CSS.
- Toast notifications for user actions.

## Prerequisites
- Node.js (v14+ recommended)
- MongoDB (Local instance or MongoDB Atlas cluster)

## Setup Instructions

### 1. Database Setup
Ensure you have MongoDB running locally on port 27017, or obtain a connection string from MongoDB Atlas.

### 2. Backend Setup
Navigate to the `server` directory:
```bash
cd server
```

Install dependencies:
```bash
npm install
```

Create a `.env` file in the `server` directory (this is ignored by git) and add your environment variables:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/task-tracker
```
*(Replace `MONGO_URI` with your Atlas connection string if using MongoDB Atlas)*

Start the backend development server:
```bash
npm run dev
```
The server will run on `http://localhost:5000`.

### 3. Frontend Setup
Open a new terminal and navigate to the `client` directory:
```bash
cd client
```

Install dependencies:
```bash
npm install
```

Create a `.env` file in the `client` directory (ignored by git) and add the backend API URL:
```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend development server:
```bash
npm run dev
```
The frontend will run on the port specified by Vite (usually `http://localhost:5173`).

## Deployment

### Backend
1. Set up a project on a platform like Render or Railway.
2. Connect your GitHub repository.
3. Configure the Root Directory to `server`.
4. Set the build command to `npm install` and start command to `node server.js`.
5. Add the `MONGO_URI` environment variable in the platform's settings.

### Frontend
1. Set up a project on a platform like Vercel or Netlify.
2. Connect your GitHub repository.
3. Configure the Root Directory to `client`.
4. Add the `VITE_API_URL` environment variable pointing to your deployed backend URL.
5. Deploy.
