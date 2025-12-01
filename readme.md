
# Task 1 - User Management Server

## Overview
A simple Express.js server that provides basic user management functionality. This project demonstrates fundamental CRUD operations (Create, Read, Update, Delete) for managing user data with email validation.

## Features
- **Get All Users** - Retrieve a list of all users
- **Get User by ID** - Fetch a specific user by their UUID
- **Create User** - Add a new user with email validation
- **Update User** - Modify existing user information
- **Delete User** - Remove a user from the system

## Tech Stack
- **Express.js** - Web framework
- **Node.js** - Runtime environment
- **Nodemon** - Development server with auto-reload

## Getting Started

### Installation
```bash
npm install
```

### Run Development Server
```bash
npm run dev
```
The server will run on `http://localhost:5000`

## API Endpoints
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `POST /api/users` - Create new user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

## Project Structure
```
backend/
├── index.js              # Main server file
├── controller/
│   ├── user.controller.js     # User CRUD logic
│   └── utils/
│       └── emailValidator.js  # Email validation utility
└── routes/
    └── userRoute.js     # API routes
```
