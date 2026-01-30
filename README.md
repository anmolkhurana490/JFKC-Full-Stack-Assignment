# JFKnowledge Assignment

A full-stack web application with authentication and user management features.

## Tech Stack

### Backend
- **Node.js + Express** - Server framework
- **MongoDB** - Database
- **JWT** - Authentication
- **Architecture**: MVC (Model-View-Controller)
  - `models/` - Database schemas (User model)
  - `api/` - Controllers & routes (for each auth, etc.)
  - `middlewares/` - Auth validation
  - `config/` - Database configuration

### Frontend
- **React** - UI library
- **Vite** - Build tool
- **React Router** - Navigation
- **Tailwind CSS** - Styling
- **Architecture**: MVVM (Model-View-ViewModel)
  - `models/` - Data structures
  - `views/` - UI components (Login, Register, Profile, Home)
  - `viewmodels/` - Business logic and state management
  - `repository/` - API communication layer

## Features

- User Registration
- User Login with JWT authentication
- User Profile management
- Protected routes
- Home page

## Project Structure

```
├── backend/
│   ├── models/          # Database models
│   ├── api/
│   │   └── auth/        # Auth controllers & routes
│   ├── middlewares/     # Auth middleware
│   ├── config/          # Database config
│   └── utils/           # JWT handlers
│
├── frontend/
│   └── src/
│       └── features/
│           ├── auth/    # Login & Register (MVVM)
│           └── home/    # Home page
```

## Getting Started

Add env variables in both /backend and /frontend (as per .env.example files).

### Backend
```bash
cd backend
npm install
npm start
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```
