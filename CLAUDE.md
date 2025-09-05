# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Structure

This is a full-stack todo list application with a separate backend and frontend:

- `backend/` - Express.js REST API server (CommonJS)
- `frontend/` - React + Vite client application (ES modules)

## Commands

### Backend Development
```bash
cd backend
npm run dev    # Start backend with nodemon on port 8000
```

### Frontend Development
```bash
cd frontend
npm run dev     # Start Vite dev server
npm run build   # Build for production
npm run lint    # Run ESLint
npm run preview # Preview production build
```

## Architecture

### Backend (Express.js)
- **File**: `backend/index.js`
- **Port**: 8000 
- **Data storage**: In-memory array (no database)
- **API endpoints**:
  - `GET /todos` - Fetch all todos
  - `POST /todos` - Create new todo (expects `{ todoText: string }`)
  - `DELETE /todos/:id` - Delete todo by UUID

### Frontend (React + Vite)
- **Main component**: `frontend/src/App.jsx` 
- **API communication**: Uses axios to communicate with backend at `http://localhost:8000`
- **State management**: Local React state with hooks
- **Key functions**:
  - `fetchData()` - GET request to load todos
  - `saveTodo()` - POST request to create todo
  - `deleteTodo(id)` - DELETE request to remove todo

### Data Flow
1. Frontend renders todo list from local state
2. User actions trigger API calls to backend
3. Backend modifies in-memory array and responds
4. Frontend updates local state and re-renders

## Development Notes

- Backend uses UUID for todo IDs
- No data persistence - todos are lost on server restart
- Frontend shows loading state when no todos exist
- Status messages display for successful operations
- CORS enabled for local development