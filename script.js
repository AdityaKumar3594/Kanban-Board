// GLOBAL VARIABLES
let tasksData = {};
let draggedItem = null;

// DOM Elements
const columns = {
    toDo: document.querySelector("#To-Do"),
    progress: document.querySelector("#Progress"),
    done: document.querySelector("#Done")
};

const modal = {
    element: document.querySelector(".modal"),
    background: document.querySelector(".modal .bg"),
    toggleButton: document.querySelector("#toggle-modal"),
    addButton: document.querySelector("#add-new-task"),
    titleInput: document.querySelector("#task-title-input"),
    descInput: document.querySelector("#task-desc-input")
};

// UTILITY FUNCTIONS

/**
 * Updates task counts and saves data to localStorage
 */
function updateTaskData() {
    Object.values(columns).forEach(column => {
        const tasks = column.querySelectorAll(".task");
        const countElement = column.querySelector(".right");
        
        // Update tasks data for localStorage
        tasksData[column.id] = Array.from(tasks).map(task => ({
            title: task.querySelector("h2").innerText,
            desc: task.querySelector("p").innerText
        }));
        
        // Update task count display
        countElement.innerText = tasks.length;
    });
    
    // Save to localStorage
    localStorage.setItem("tasks", JSON.stringify(tasksData));
}

//  Creates a new task element with all necessary event listeners
function createTaskElement(title, description) {
    const taskDiv = document.createElement("div");
    taskDiv.classList.add("task");
    taskDiv.setAttribute("draggable", "true");
    taskDiv.innerHTML = `
        <h2>${title}</h2>
        <p>${description}</p>
        <button class="delete-btn">Delete</button>
    `;
    
    // Add drag event listeners
    addTaskDragEvents(taskDiv);
    
    // Add delete functionality
    addDeleteFunctionality(taskDiv);
    
    return taskDiv;
}

// Adds drag event listeners to a task element
 
function addTaskDragEvents(taskElement) {
    taskElement.addEventListener("dragstart", () => {
        draggedItem = taskElement;
    });
    
    taskElement.addEventListener("dragend", () => {
        draggedItem = null;
    });
}

// Adds delete functionality to a task element
function addDeleteFunctionality(taskElement) {
    const deleteButton = taskElement.querySelector(".delete-btn");
    deleteButton.addEventListener("click", (e) => {
        e.stopPropagation(); // Prevent event bubbling
        
        // Remove task from DOM
        taskElement.remove();
        
        // Update data and localStorage
        updateTaskData();
    });
}

// ===== DRAG AND DROP FUNCTIONALITY =====

// Adds drag and drop event listeners to a column

function addColumnDragEvents(column) {
    column.addEventListener("dragover", (e) => {
        e.preventDefault();
    });
    
    column.addEventListener("dragenter", (e) => {
        e.preventDefault();
        column.classList.add("hover-over");
    });
    
    column.addEventListener("dragleave", () => {
        column.classList.remove("hover-over");
    });
    
    column.addEventListener("drop", (e) => {
        e.preventDefault();
        
        if (draggedItem) {
            column.appendChild(draggedItem);
        }
        
        column.classList.remove("hover-over");
        updateTaskData();
    });
}

// MODAL FUNCTIONALITY 

// Opens the add task modal
 
function openModal() {
    modal.element.classList.add("active");
}

// Closes the add task modal and clears inputs
 
function closeModal() {
    modal.element.classList.remove("active");
    modal.titleInput.value = "";
    modal.descInput.value = "";
}

// Handles adding a new task

function addNewTask() {
    const title = modal.titleInput.value.trim();
    const description = modal.descInput.value.trim();
    
    // Validate inputs
    if (!title || !description) {
        alert("Please fill in both title and description");
        return;
    }
    
    // Create and add new task
    const newTask = createTaskElement(title, description);
    columns.toDo.appendChild(newTask);
    
    // Update data and close modal
    updateTaskData();
    closeModal();
}

// LOCAL STORAGE INITIALIZATION 

// Loads tasks from localStorage on page load
 
function loadTasksFromStorage() {
    if (!localStorage.getItem("tasks")) return;
    
    const data = JSON.parse(localStorage.getItem("tasks"));
    
    for (const columnId in data) {
        const column = document.querySelector(`#${columnId}`);
        if (!column) continue;
        
        data[columnId].forEach(taskData => {
            const taskElement = createTaskElement(taskData.title, taskData.desc);
            column.appendChild(taskElement);
        });
        
        // Update task count
        const tasks = column.querySelectorAll(".task");
        const countElement = column.querySelector(".right");
        countElement.innerText = tasks.length;
    }
}

// EVENT LISTENERS SETUP 

// Sets up all event listeners
function initializeEventListeners() {
    // Column drag events
    Object.values(columns).forEach(addColumnDragEvents);
    
    // Modal events
    modal.toggleButton.addEventListener("click", openModal);
    modal.background.addEventListener("click", closeModal);
    modal.addButton.addEventListener("click", addNewTask);
    
    // Add existing task drag events (for tasks loaded from localStorage)
    document.querySelectorAll(".task").forEach(task => {
        addTaskDragEvents(task);
        addDeleteFunctionality(task);
    });
}

// INITIALIZATION 

// Initialize the application
 
function init() {
    loadTasksFromStorage();
    initializeEventListeners();
}

// Start the application when DOM is loaded
document.addEventListener("DOMContentLoaded", init);