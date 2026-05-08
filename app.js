const BASE_URL = "http://localhost:8000";

const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const addTaskButton = document.getElementById("add-task-btn");
const inputHint = document.getElementById("input-hint");
const errorBanner = document.getElementById("error-banner");
const emptyState = document.getElementById("empty-state");
const taskList = document.getElementById("task-list");
const clickSound = new Audio("./voice/unyah.mp3");

function endpoint(path) {
  return `${BASE_URL}${path}`;
}

function setAddLoading(isLoading) {
  addTaskButton.disabled = isLoading;
  addTaskButton.textContent = isLoading ? "Adding..." : "Add Task";
}

function showInputHint(message) {
  inputHint.textContent = message || "";
}

function showError(message) {
  errorBanner.textContent = message;
  errorBanner.classList.remove("hidden");
}

function clearError() {
  errorBanner.textContent = "";
  errorBanner.classList.add("hidden");
}

function updateEmptyState() {
  const hasTasks = taskList.children.length > 0;
  emptyState.classList.toggle("hidden", hasTasks);
}

function playClickSound() {
  clickSound.currentTime = 0;
  clickSound.play().catch(() => {
    // Ignore playback interruptions from rapid clicks or browser policies.
  });
}

async function request(path, method, body, params) {
  const options = {
    method,
    headers: {
      "Content-Type": "application/json"
    }
  };

  if (body !== undefined) {
    options.body = JSON.stringify(body);
  }

  let url = endpoint(path);
  if (params && Object.keys(params).length > 0) {
    const searchParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        searchParams.append(key, String(value));
      }
    });
    const queryString = searchParams.toString();
    if (queryString) {
      url = `${url}?${queryString}`;
    }
  }

  const response = await fetch(url, options);

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  const responseType = response.headers.get("content-type") || "";
  if (responseType.includes("application/json")) {
    return response.json();
  }

  return null;
}

function renderTask(taskObj) {
  const taskCard = document.createElement("article");
  taskCard.className = "task-card";
  taskCard.dataset.id = String(taskObj.ID);
  taskCard.setAttribute("data-id", String(taskObj.ID));

  if (taskObj.Completed) {
    taskCard.classList.add("task-completed");
  }

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.className = "task-checkbox";
  checkbox.checked = taskObj.Completed == 1;
  checkbox.setAttribute("aria-label", `Mark "${taskObj.Name}" as completed`);

  const title = document.createElement("p");
  title.className = "task-name";
  title.textContent = taskObj.Name;

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.className = "btn-delete";
  deleteButton.textContent = "✕";
  deleteButton.setAttribute("aria-label", `Delete "${taskObj.Name}"`);

  checkbox.addEventListener("change", async () => {
    checkbox.disabled = true;
    deleteButton.disabled = true;
    clearError();

    try {
      await markCompleted(taskObj.ID);
      taskCard.classList.add("task-completed");
      checkbox.checked = true;
      checkbox.disabled = true;
    } catch (error) {
      checkbox.checked = false;
      checkbox.disabled = false;
      deleteButton.disabled = false;
      showError(getErrorMessage(error, "Could not mark task as completed."));
    }
  });

  deleteButton.addEventListener("click", async () => {
    checkbox.disabled = true;
    deleteButton.disabled = true;
    clearError();

    try {
      await deleteTask(taskObj.ID);
      removeTaskFromDom(taskCard);
    } catch (error) {
      checkbox.disabled = false;
      deleteButton.disabled = false;
      showError(getErrorMessage(error, "Could not delete task."));
    }
  });

  taskCard.append(checkbox, title, deleteButton);
  return taskCard;
}

async function loadTasks() {
  clearError();
  try {
    const { tasks } = await request("/Tasks", "GET");
    console.log("Loaded tasks:", tasks);
    taskList.innerHTML = "";
    tasks.forEach((taskObj) => {
      taskList.appendChild(renderTask(taskObj));
    });
    updateEmptyState();
  } catch (error) {
    showError(getErrorMessage(error, "Could not load tasks."));
  }
}

async function addTask(name) {
  return request("/Create", "POST", { Name: name });
}

async function deleteTask(id) {
  return request("/Delete", "DELETE", { Id: id });
}

async function markCompleted(id) {
  return request("/MarkCompleted", "PATCH", { Id: id });
}

function removeTaskFromDom(taskCard) {
  taskCard.classList.add("is-deleting");
  const onTransitionEnd = () => {
    taskCard.removeEventListener("transitionend", onTransitionEnd);
    taskCard.remove();
    updateEmptyState();
  };
  taskCard.addEventListener("transitionend", onTransitionEnd);
}

function getErrorMessage(error, fallback) {
  if (error instanceof Error && error.message) {
    return `${fallback} ${error.message}`;
  }
  return fallback;
}

taskForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  clearError();

  const taskName = taskInput.value.trim();
  if (!taskName) {
    showInputHint("Please enter a task name.");
    return;
  }

  showInputHint("");
  setAddLoading(true);

  try {
    const createdTask = await addTask(taskName);
    taskList.appendChild(renderTask(createdTask));
    taskInput.value = "";
    taskInput.focus();
    updateEmptyState();
  } catch (error) {
    showError(getErrorMessage(error, "Could not add task."));
  } finally {
    setAddLoading(false);
  }
});

taskInput.addEventListener("input", () => {
  if (taskInput.value.trim()) {
    showInputHint("");
  }
});

document.addEventListener("click", playClickSound);

document.addEventListener("DOMContentLoaded", () => {
  loadTasks();
});
