# Mini-Task-Manager

A simple task manager built with React and Vite.

## Features
- Add a task
- Display the task list
- Mark a task as completed
- Delete a task
- Show the total number of tasks and the number of completed tasks

## Tech Stack
- React (useState hook)
- Vite
- CSS

## How It Works
- Tasks are stored in React state as an array of objects: `{ id, title, completed }`.
- Adding, completing and deleting create a new array, and React re-renders the UI.
- The task counts are calculated from the array on every render.

## Getting Started
1. Clone the repository
   git clone https://github.com/YOUR-USERNAME/task-manager.git
2. Go into the folder
   cd task-manager
3. Install dependencies
   npm install
4. Start the app
   npm run dev
5. Open http://localhost:5173 in your browser

## Project Structure
- src/App.jsx: main component with all the logic
- src/App.css: styles
- src/main.jsx: entry point

## Future Improvements
- Save tasks with localStorage
- Edit tasks
- Filter by All / Active / Completed
