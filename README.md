# Task Manager - React + Vite

A modern, feature-rich task management application built with React and Vite. Manage your tasks efficiently with filtering, pagination, progress tracking, and persistent storage.

## Features

- **Add & Edit Tasks**: Create tasks with title, description, priority, and status
- **Search & Filter**: Find tasks by title, priority level, and status
- **Pagination**: Browse tasks with 5 tasks per page
- **Progress Tracking**: Visual progress bar showing completion percentage
- **Persistent Storage**: Tasks saved to localStorage automatically
- **Responsive Design**: Clean, light-mode UI with smooth interactions
- **Edit Modal**: Update tasks with a dedicated modal interface

## Prerequisites

- Node.js (v16 or higher)
- npm (v7 or higher)

## Installation

1. **Clone or navigate to the project directory**

   ```bash
   cd task-manager-HVA
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

   This will install:

   - `react` & `react-dom` - UI library
   - `uuid` - Unique ID generation for tasks
   - `vite` - Build tool
   - `eslint` & plugins - Code linting

## Usage

### Development Mode

```bash
npm run dev
```

Opens the app at `http://localhost:5173`

## Project Structure

```
src/
├── components/
│   ├── TaskForm.jsx          # Add task form
│   ├── TaskList.jsx          # Display tasks
│   ├── TaskItem.jsx          # Individual task card
│   ├── EditTaskModal.jsx     # Edit task modal
│   ├── SearchBar.jsx         # Search functionality
│   ├── Filters.jsx           # Priority & status filters
│   ├── ProgressTracker.jsx   # Progress visualization
│   └── Pagination.jsx        # Page navigation
├── App.jsx                   # Main app component
├── App.css                   # Styling
├── main.jsx                  # React entry point
└── index.css                 # Global styles
```

## Key Dependencies

| Package   | Version | Purpose                 |
| --------- | ------- | ----------------------- |
| react     | ^19.2.0 | UI library              |
| react-dom | ^19.2.0 | DOM rendering           |
| uuid      | ^13.0.0 | Unique task IDs         |
| vite      | ^7.2.4  | Dev server & build tool |

## Technologies Used

- **React 19** - Component-based UI
- **Vite** - Fast build tool with HMR
- **CSS3** - Modern styling with flexbox
- **localStorage** - Client-side persistent storage
- **ESLint** - Code quality

## Features Explained

| Feature         | Description                                                                                         |
| --------------- | --------------------------------------------------------------------------------------------------- |
| **Add Task**    | Enter title, description, set priority (Low/Medium/High) and status (Pending/In Progress/Completed) |
| **Search**      | Real-time search by task title                                                                      |
| **Filters**     | Filter by priority level or task status                                                             |
| **Edit**        | Click "Edit" button to modify any task                                                              |
| **Delete**      | Remove tasks with delete button                                                                     |
| **Progress**    | Track completion with visual progress bar                                                           |
| **Pagination**  | Navigate through tasks 5 per page                                                                   |
| **Persistence** | All tasks auto-saved to browser localStorage                                                        |

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Development Notes

- Tasks are stored in browser localStorage and persist across sessions
- Each task has a unique UUID identifier
- Filtering and pagination work independently and together
- Modal overlay prevents interaction with background while editing
- Light mode styling ensures consistent, readable UI across all devices

## License

This project is open source and available for educational purposes.
