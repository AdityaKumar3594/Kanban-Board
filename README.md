# Kanban Board

A simple, interactive Kanban board application built with vanilla HTML, CSS, and JavaScript. Organize your tasks across three columns: To Do, In Progress, and Completed with drag-and-drop functionality and persistent storage.

## Features

- **Drag & Drop**: Move tasks between columns seamlessly
- **Task Management**: Add new tasks with title and description
- **Delete Tasks**: Remove tasks with a single click
- **Persistent Storage**: Tasks are saved to localStorage and persist between sessions
- **Task Counter**: Real-time count of tasks in each column
- **Responsive Design**: Clean, modern interface that works on different screen sizes
- **Modal Interface**: User-friendly modal for adding new tasks

## Demo

The Kanban board consists of three columns:
- **To Do**: Tasks that need to be started
- **In Progress**: Tasks currently being worked on
- **Completed**: Finished tasks

## Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- No additional dependencies required

### Installation

1. Clone or download the project files
2. Ensure you have all three files in the same directory:
   - `index.html`
   - `style.css`
   - `script.js`
3. Open `index.html` in your web browser

### Usage

#### Adding Tasks
1. Click the "Add new Task" button in the top navigation
2. Fill in the task title and description in the modal
3. Click "Add Task" to create the task (it will appear in the "To Do" column)

#### Moving Tasks
- Click and drag any task to move it between columns
- Tasks can be moved from any column to any other column
- The task count updates automatically when tasks are moved

#### Deleting Tasks
- Click the red "Delete" button on any task to remove it permanently
- The task count and localStorage are updated automatically

## File Structure

```
kanban-board/
├── index.html          # Main HTML structure
├── style.css           # Styling and layout
├── script.js           # JavaScript functionality
└── README.md           # Project documentation
```

## Technical Details

### HTML Structure
- Semantic HTML5 structure with `main`, `nav`, and `section` elements
- Three column layout for task organization
- Modal overlay for task creation
- Accessible form inputs with proper labels

### CSS Features
- CSS Custom Properties (variables) for consistent theming
- Flexbox layout for responsive design
- Smooth transitions and hover effects
- Dark theme with modern styling
- Backdrop blur effect for modal overlay

### JavaScript Functionality
- **Modular Architecture**: Code organized into logical sections with clear separation of concerns
- **Event-Driven**: Uses event listeners for all user interactions
- **Local Storage**: Automatic saving and loading of tasks
- **Drag & Drop API**: Native HTML5 drag and drop implementation
- **Error Handling**: Input validation and user feedback

### Key Functions

#### Core Functions
- `init()`: Initializes the application
- `loadTasksFromStorage()`: Loads saved tasks from localStorage
- `updateTaskData()`: Updates task counts and saves to localStorage
- `createTaskElement()`: Creates new task DOM elements with event listeners

#### Task Management
- `addNewTask()`: Handles new task creation with validation
- `addDeleteFunctionality()`: Adds delete capability to tasks
- `addTaskDragEvents()`: Adds drag and drop events to tasks

#### UI Management
- `openModal()` / `closeModal()`: Modal state management
- `addColumnDragEvents()`: Handles drop zones for columns

## Customization

### Themes
Modify CSS custom properties in `:root` to change colors:

```css
:root {
    --bg-color: #000;              /* Background color */
    --txt-color: #fff;             /* Text color */
    --bg-button: #e63946;          /* Button background */
    --bg-task-color: rgba(56, 51, 51, 0.788);  /* Task card background */
    --bg-delete-button: rgb(230, 18, 28);      /* Delete button color */
}
```

### Adding New Columns
To add additional columns:
1. Add new column HTML in `index.html`
2. Add corresponding CSS styling
3. Update the `columns` object in `script.js`
4. Modify the `updateTaskData()` function to include the new column

## Data Storage

Tasks are stored in the browser's localStorage as JSON with the following structure:

```json
{
  "To-Do": [
    {
      "title": "Task Title",
      "desc": "Task Description"
    }
  ],
  "Progress": [],
  "Done": []
}
```

## Contributing

1. Fork the project
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

For questions or issues, please create an issue in the project repository or contact the maintainer.