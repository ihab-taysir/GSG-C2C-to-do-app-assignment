// DOM Elements
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const warning = document.getElementById("warning");

// Global array to store tasks
let tasks = [];

// Load tasks from localStorage on page load
document.addEventListener("DOMContentLoaded", loadTasks);

/**
 * Save tasks array to localStorage
 */
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

/**
 * Load tasks from localStorage and render them
 */
function loadTasks() {
  tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  taskList.innerHTML = ""; // clear before re-render
  tasks.forEach((task) => {
    createTaskElement(task.text, task.completed);
  });
}

/**
 * Create a new task element in the DOM
 * @param {string} taskText - The text of the task
 * @param {boolean} completed - Whether the task is completed or not
 */
function createTaskElement(taskText, completed = false) {
  const li = document.createElement("li");

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = completed;

  const span = document.createElement("span");
  span.textContent = taskText;

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.classList.add("delete");

  li.appendChild(checkbox);
  li.appendChild(span);
  li.appendChild(deleteBtn);

  if (completed) {
    li.classList.add("completed");
  }

  taskList.appendChild(li);
}

/**
 * Add a new task to the array + DOM + localStorage
 */
function addTask() {
  const taskText = taskInput.value.trim();

  if (taskText === "") {
    // Show warning if input is empty
    warning.classList.remove("hidden");
    setTimeout(() => warning.classList.add("hidden"), 2000);
    return;
  }

  // Add to array
  const newTask = { text: taskText, completed: false };
  tasks.push(newTask);

  // Add to DOM
  createTaskElement(taskText);

  // Save to localStorage
  saveTasks();

  // Clear input
  taskInput.value = "";
}

// Add task on button click
addTaskBtn.addEventListener("click", addTask);

// Add task on Enter key press
taskInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") addTask();
});

// Event Delegation for marking complete & deleting
taskList.addEventListener("click", (e) => {
  const li = e.target.parentElement;
  const taskText = li.querySelector("span").textContent;

  if (e.target.tagName === "INPUT" && e.target.type === "checkbox") {
    li.classList.toggle("completed");

    // Update in tasks array
    const task = tasks.find((t) => t.text === taskText);
    if (task) task.completed = e.target.checked;

    saveTasks();
  }

  if (e.target.classList.contains("delete")) {
    li.classList.add("fade-out");

    li.addEventListener(
      "transitionend",
      () => {
        // Remove from array
        tasks = tasks.filter((t) => t.text !== taskText);

        // Remove from DOM
        li.remove();

        // Save updated array
        saveTasks();
      },
      { once: true }
    );
  }
});
