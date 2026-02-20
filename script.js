// DOM selection
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

// Load tasks from localStorage
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Render saved tasks on page load
tasks.forEach(task => {
    createTask(task.text, task.completed);
});

// Event listeners
addTaskBtn.addEventListener("click", addTask);

taskInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        addTask();
    }
});

// Add a new task
function addTask() {
    const text = taskInput.value.trim();
    if (text === "") return;

    const task = {
        text: text,
        completed: false
    };

    tasks.push(task);
    saveTasks();
    createTask(task.text, task.completed);

    taskInput.value = "";
}

// Create a task element
function createTask(text, completed) {
    const li = document.createElement("li");

    // Checkbox
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = completed;

    checkbox.addEventListener("change", function () {
        li.classList.toggle("completed");
        toggleTask(text);
    });

    // Task text
    const span = document.createElement("span");
    span.textContent = text;

    // Delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "X";

    deleteBtn.addEventListener("click", function () {
        deleteTask(text);
        li.remove();
    });

    // Apply completed style if needed
    if (completed) {
        li.classList.add("completed");
    }

    // Build the list item
    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);

    taskList.appendChild(li);
}

// Toggle completion status
function toggleTask(text) {
    tasks = tasks.map(task =>
        task.text === text
            ? { ...task, completed: !task.completed }
            : task
    );
    saveTasks();
}

// Delete a task
function deleteTask(text) {
    tasks = tasks.filter(task => task.text !== text);
    saveTasks();
}

// Save tasks to localStorage
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

