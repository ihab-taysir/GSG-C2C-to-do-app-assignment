// DOM Elements
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const warning = document.getElementById("warning");

// Load tasks from localStorage on page load
document.addEventListener("DOMContentLoaded", loadTasks);

/**
 * Save current tasks to localStorage
 */
function saveTasks() {
  const tasks = [];
  taskList.querySelectorAll("li").forEach((li) => {
    tasks.push({
      text: li.querySelector("span").textContent,
      completed: li.classList.contains("completed"),
    });
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

/**
 * Load tasks from localStorage
 */
function loadTasks() {
  const storedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
  storedTasks.forEach((task) => {
    createTaskElement(task.text, task.completed);
  });
}

/**
 * Create a new task element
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
 * Add a new task to the list
 */
function addTask() {
  const taskText = taskInput.value.trim();

  if (taskText === "") {
    // Show warning if input is empty
    warning.classList.remove("hidden");
    setTimeout(() => warning.classList.add("hidden"), 2000);
    return;
  }

  createTaskElement(taskText);
  saveTasks();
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
  if (e.target.tagName === "INPUT" && e.target.type === "checkbox") {
    e.target.parentElement.classList.toggle("completed");
    saveTasks();
  }

  if (e.target.classList.contains("delete")) {
    const li = e.target.parentElement;
    li.classList.add("fade-out");

    // Wait for animation to finish before removing
    li.addEventListener(
      "transitionend",
      () => {
        li.remove();
        saveTasks();
      },
      { once: true }
    );
  }
});
