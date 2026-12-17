const taskForm = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");
const prioritySelect = document.querySelector("#task-priority");
const board = document.querySelector("#board");
const message = document.querySelector("#message");

const statuses = ["todo", "doing", "done"];

// Starting tasks from the Week 1 board.
// All task cards are created from this array.
let tasks = [
  { id: 1, title: "Design Homepage", priority: "high", status: "todo" },
  { id: 2, title: "Create Login Page", priority: "medium", status: "todo" },
  { id: 3, title: "Build Dashboard", priority: "high", status: "doing" },
  { id: 4, title: "Style Navigation", priority: "medium", status: "doing" },
  { id: 5, title: "Project Setup", priority: "low", status: "done" },
  { id: 6, title: "Create Header", priority: "medium", status: "done" }
];

let nextId = 7;

function renderBoard() {
  // Clear each column before drawing cards from the array.
  document.querySelectorAll(".column").forEach((column) => {
    column.querySelector(".task-list").replaceChildren();
    column.querySelector(".task-count").textContent = "0";
  });

  tasks.forEach((task) => {
    const column = document.querySelector(
      `.column[data-status="${task.status}"]`
    );

    if (!column) return;

    const card = document.createElement("article");
    card.className = "task-card";
    card.dataset.id = task.id;

    const title = document.createElement("h3");
    title.textContent = task.title;

    const priority = document.createElement("span");
    priority.className = `priority priority-${task.priority}`;
    priority.textContent =
      task.priority.charAt(0).toUpperCase() + task.priority.slice(1);

    const date = document.createElement("p");
    date.textContent = "Task in " + getStatusName(task.status);

    const actions = document.createElement("div");
    actions.className = "task-actions";

    const statusIndex = statuses.indexOf(task.status);

    if (statusIndex > 0) {
      actions.appendChild(
        createActionButton("← Move left", "move-left", "move-btn")
      );
    }

    if (statusIndex < statuses.length - 1) {
      actions.appendChild(
        createActionButton("Move right →", "move-right", "move-btn")
      );
    }

    actions.appendChild(
      createActionButton("Delete", "delete", "delete-btn")
    );

    card.append(title, priority, date, actions);
    column.querySelector(".task-list").appendChild(card);

    const count = column.querySelectorAll(".task-card").length;
    column.querySelector(".task-count").textContent = count;
  });
}

function createActionButton(label, action, className) {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = label;
  button.dataset.action = action;
  button.className = className;
  return button;
}

function getStatusName(status) {
  if (status === "todo") return "To Do";
  if (status === "doing") return "In Progress";
  return "Done";
}

taskForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const title = taskInput.value.trim();

  if (title === "") {
    message.textContent = "Please enter a task title.";
    taskInput.focus();
    return;
  }

  tasks.push({
    id: nextId++,
    title,
    priority: prioritySelect.value,
    status: "todo"
  });

  taskForm.reset();
  message.textContent = "Task added.";
  renderBoard();
  taskInput.focus();
});

// One board listener handles actions on all current and future task cards.
board.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button || !board.contains(button)) return;

  const card = button.closest(".task-card");
  if (!card) return;

  const taskId = Number(card.dataset.id);
  const task = tasks.find((item) => item.id === taskId);
  if (!task) return;

  const action = button.dataset.action;

  if (action === "delete") {
    const confirmed = window.confirm(`Delete "${task.title}"?`);
    if (!confirmed) return;

    tasks = tasks.filter((item) => item.id !== taskId);
    message.textContent = "Task deleted.";
    renderBoard();
    return;
  }

  const currentIndex = statuses.indexOf(task.status);

  if (action === "move-left" && currentIndex > 0) {
    task.status = statuses[currentIndex - 1];
    message.textContent = `Task moved to ${getStatusName(task.status)}.`;
  } else if (
    action === "move-right" &&
    currentIndex < statuses.length - 1
  ) {
    task.status = statuses[currentIndex + 1];
    message.textContent = `Task moved to ${getStatusName(task.status)}.`;
  }

  renderBoard();
});

renderBoard();