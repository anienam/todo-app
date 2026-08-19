/* ========================================
   TASKFLOW
   To-Do List Application
   ======================================== */

/* ========================================
   1. PRE-LOADED TASKS
   ======================================== */

const defaultTasks = [
  {
    id: 1,
    title: "Review frontend project requirements",
    category: "learning",
    priority: "high",
    dueDate: "2026-08-17",
    notes: "Review the capstone brief and identify all required deliverables.",
    completed: false,
  },
  {
    id: 2,
    title: "Update personal portfolio",
    category: "work",
    priority: "high",
    dueDate: "2026-08-18",
    notes: "Add recent projects and update the skills section.",
    completed: false,
  },
  {
    id: 3,
    title: "Practice JavaScript array methods",
    category: "learning",
    priority: "medium",
    dueDate: "2026-08-18",
    notes: "Review map, filter, find, reduce, and forEach.",
    completed: false,
  },
  {
    id: 4,
    title: "Organize project assets",
    category: "work",
    priority: "low",
    dueDate: "2026-08-19",
    notes: "Clean up images, icons, and unused files.",
    completed: true,
  },
  {
    id: 5,
    title: "Read frontend accessibility guidelines",
    category: "learning",
    priority: "medium",
    dueDate: "2026-08-19",
    notes: "Review semantic HTML, keyboard navigation, and focus states.",
    completed: false,
  },
  {
    id: 6,
    title: "Review GitHub repositories",
    category: "work",
    priority: "low",
    dueDate: "2026-08-20",
    notes: "Make sure project repositories have clear README files.",
    completed: false,
  },
  {
    id: 7,
    title: "Build responsive navigation",
    category: "work",
    priority: "high",
    dueDate: "2026-08-20",
    notes: "Test navigation across desktop, tablet, and mobile.",
    completed: true,
  },
  {
    id: 8,
    title: "Read a chapter of a book",
    category: "personal",
    priority: "low",
    dueDate: "2026-08-20",
    notes: "Spend some quiet time reading.",
    completed: false,
  },
  {
    id: 9,
    title: "Test mobile layouts",
    category: "work",
    priority: "high",
    dueDate: "2026-08-21",
    notes: "Check common breakpoints and prevent horizontal overflow.",
    completed: false,
  },
  {
    id: 10,
    title: "Clean desktop workspace",
    category: "personal",
    priority: "low",
    dueDate: "2026-08-21",
    notes: "Organize files and remove unnecessary downloads.",
    completed: true,
  },
  {
    id: 11,
    title: "Practice DOM manipulation",
    category: "learning",
    priority: "medium",
    dueDate: "2026-08-22",
    notes: "Build a small interface using createElement and event listeners.",
    completed: false,
  },
  {
    id: 12,
    title: "Review CSS Grid",
    category: "learning",
    priority: "medium",
    dueDate: "2026-08-22",
    notes: "Practice responsive grid layouts.",
    completed: true,
  },
  {
    id: 13,
    title: "Prepare project screenshots",
    category: "work",
    priority: "medium",
    dueDate: "2026-08-23",
    notes: "Capture clean screenshots for project documentation.",
    completed: false,
  },
  {
    id: 14,
    title: "Update LinkedIn project section",
    category: "work",
    priority: "low",
    dueDate: "2026-08-23",
    notes: "Add recent frontend projects to LinkedIn.",
    completed: false,
  },
  {
    id: 15,
    title: "Practice form validation",
    category: "learning",
    priority: "high",
    dueDate: "2026-08-24",
    notes: "Implement validation and clear user feedback.",
    completed: true,
  },
  {
    id: 16,
    title: "Review localStorage",
    category: "learning",
    priority: "medium",
    dueDate: "2026-08-24",
    notes: "Practice storing, retrieving, and updating JSON data.",
    completed: false,
  },
  {
    id: 17,
    title: "Plan next portfolio project",
    category: "personal",
    priority: "low",
    dueDate: "2026-08-25",
    notes: "Write down possible ideas and required features.",
    completed: false,
  },
  {
    id: 18,
    title: "Test keyboard navigation",
    category: "work",
    priority: "high",
    dueDate: "2026-08-25",
    notes: "Ensure interactive elements can be reached using the keyboard.",
    completed: false,
  },
  {
    id: 19,
    title: "Review JavaScript functions",
    category: "learning",
    priority: "medium",
    dueDate: "2026-08-26",
    notes: "Practice parameters, return values, and reusable functions.",
    completed: true,
  },
  {
    id: 20,
    title: "Organize personal notes",
    category: "personal",
    priority: "low",
    dueDate: "2026-08-26",
    notes: "Sort notes into useful categories.",
    completed: false,
  },
  {
    id: 21,
    title: "Review browser developer tools",
    category: "learning",
    priority: "medium",
    dueDate: "2026-08-27",
    notes: "Practice inspecting elements and debugging JavaScript.",
    completed: false,
  },
  {
    id: 22,
    title: "Test application on Chrome",
    category: "work",
    priority: "high",
    dueDate: "2026-08-27",
    notes: "Check functionality and browser console errors.",
    completed: false,
  },
  {
    id: 23,
    title: "Test application on Firefox",
    category: "work",
    priority: "medium",
    dueDate: "2026-08-28",
    notes: "Check layout and interactions.",
    completed: false,
  },
  {
    id: 24,
    title: "Review semantic HTML",
    category: "learning",
    priority: "medium",
    dueDate: "2026-08-28",
    notes: "Replace unnecessary divs with meaningful semantic elements.",
    completed: true,
  },
  {
    id: 25,
    title: "Create project README",
    category: "work",
    priority: "high",
    dueDate: "2026-08-29",
    notes: "Document features, technologies, setup, and screenshots.",
    completed: false,
  },
  {
    id: 26,
    title: "Review responsive breakpoints",
    category: "learning",
    priority: "low",
    dueDate: "2026-08-29",
    notes: "Check tablet and mobile layouts.",
    completed: false,
  },
  {
    id: 27,
    title: "Clean unused CSS",
    category: "work",
    priority: "low",
    dueDate: "2026-08-30",
    notes: "Remove styles that are no longer needed.",
    completed: false,
  },
  {
    id: 28,
    title: "Practice event delegation",
    category: "learning",
    priority: "medium",
    dueDate: "2026-08-30",
    notes: "Use parent elements to handle dynamic child events.",
    completed: true,
  },
  {
    id: 29,
    title: "Review completed capstone features",
    category: "work",
    priority: "high",
    dueDate: "2026-08-31",
    notes: "Compare the finished project against the assessment requirements.",
    completed: false,
  },
  {
    id: 30,
    title: "Prepare final project demonstration",
    category: "work",
    priority: "high",
    dueDate: "2026-09-01",
    notes: "Prepare a concise walkthrough of the application.",
    completed: false,
  },
];

/* ========================================
   2. DOM ELEMENTS
   ======================================== */

const taskList = document.getElementById("task-list");

const emptyState = document.getElementById("empty-state");

const searchInput = document.getElementById("search-input");

const categoryFilter = document.getElementById("category-filter");

const priorityFilter = document.getElementById("priority-filter");

const filterButtons = document.querySelectorAll(".filter-btn");

const totalTasks = document.getElementById("total-tasks");

const activeTasks = document.getElementById("active-tasks");

const completedTasks = document.getElementById("completed-tasks");

const highPriorityTasks = document.getElementById("high-priority-tasks");

const resultsCount = document.getElementById("results-count");

const addTaskButton = document.getElementById("add-task-btn");

const emptyAddButton = document.getElementById("empty-add-btn");

const modal = document.getElementById("task-modal");

const modalCloseButton = document.getElementById("modal-close");

const cancelButton = document.getElementById("cancel-btn");

const taskForm = document.getElementById("task-form");

const modalTitle = document.getElementById("modal-title");

const taskTitleInput = document.getElementById("task-title");

const taskCategoryInput = document.getElementById("task-category");

const taskPriorityInput = document.getElementById("task-priority");

const taskDateInput = document.getElementById("task-date");

const taskNotesInput = document.getElementById("task-notes");

const formError = document.getElementById("form-error");

/* ========================================
   3. STATE
   ======================================== */

const STORAGE_KEY = "taskflow-tasks";

let tasks = loadTasks();

let currentFilter = "all";

let editingTaskId = null;

/* ========================================
   4. LOCAL STORAGE
   ======================================== */

function loadTasks() {
  const savedTasks = localStorage.getItem(STORAGE_KEY);

  if (!savedTasks) {
    return [...defaultTasks];
  }

  try {
    return JSON.parse(savedTasks);
  } catch (error) {
    console.error("Unable to load saved tasks:", error);

    return [...defaultTasks];
  }
}

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

/* ========================================
   5. INITIALIZE
   ======================================== */

function initializeApp() {
  renderTasks();
  updateStatistics();
}

initializeApp();

/* ========================================
   6. FILTER TASKS
   ======================================== */

function getFilteredTasks() {
  const searchTerm = searchInput.value.trim().toLowerCase();

  const selectedCategory = categoryFilter.value;

  const selectedPriority = priorityFilter.value;

  return tasks.filter((task) => {
    const matchesSearch = task.title.toLowerCase().includes(searchTerm);

    const matchesCategory =
      selectedCategory === "all" || task.category === selectedCategory;

    const matchesPriority =
      selectedPriority === "all" || task.priority === selectedPriority;

    const matchesStatus =
      currentFilter === "all" ||
      (currentFilter === "active" && !task.completed) ||
      (currentFilter === "completed" && task.completed);

    return matchesSearch && matchesCategory && matchesPriority && matchesStatus;
  });
}

/* ========================================
   7. RENDER TASKS
   ======================================== */

function renderTasks() {
  const filteredTasks = getFilteredTasks();

  taskList.innerHTML = "";

  resultsCount.textContent = `${filteredTasks.length} ${
    filteredTasks.length === 1 ? "task" : "tasks"
  }`;

  if (filteredTasks.length === 0) {
    emptyState.hidden = false;
    return;
  }

  emptyState.hidden = true;

  filteredTasks.forEach((task) => {
    const taskCard = createTaskCard(task);

    taskList.appendChild(taskCard);
  });
}

/* ========================================
   8. CREATE TASK CARD
   ======================================== */

function createTaskCard(task) {
  const article = document.createElement("article");

  article.className = "task-card";

  if (task.completed) {
    article.classList.add("completed");
  }

  const categoryLabel = capitalize(task.category);

  const priorityLabel = capitalize(task.priority);

  const formattedDate = formatDate(task.dueDate);

  article.innerHTML = `

    <button
      type="button"
      class="task-check"
      data-action="toggle"
      data-id="${task.id}"
      aria-label="${
        task.completed ? "Mark task as active" : "Mark task as completed"
      }"
    >
      ✓
    </button>


    <div class="task-main">

      <h3 class="task-title">
        ${escapeHtml(task.title)}
      </h3>


      <div class="task-meta">

        <span
          class="task-tag category-${task.category}"
        >
          ${categoryLabel}
        </span>

        <span
          class="task-tag priority-${task.priority}"
        >
          ${priorityLabel}
        </span>

        ${
          formattedDate
            ? `
              <span class="task-date">
                Due ${formattedDate}
              </span>
            `
            : ""
        }

      </div>


      ${
        task.notes
          ? `
            <p class="task-notes">
              ${escapeHtml(task.notes)}
            </p>
          `
          : ""
      }

    </div>


    <div class="task-actions">

      <button
        type="button"
        class="task-action"
        data-action="edit"
        data-id="${task.id}"
      >
        Edit
      </button>

      <button
        type="button"
        class="task-action delete"
        data-action="delete"
        data-id="${task.id}"
      >
        Delete
      </button>

    </div>

  `;

  return article;
}

/* ========================================
   9. FORMAT DATE
   ======================================== */

function formatDate(dateString) {
  if (!dateString) {
    return "";
  }

  const date = new Date(`${dateString}T00:00:00`);

  if (Number.isNaN(date.getTime())) {
    return "";
  }

  return date.toLocaleDateString("en-NG", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

/* ========================================
   10. CAPITALIZE
   ======================================== */

function capitalize(value) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

/* ========================================
   11. ESCAPE HTML
   ======================================== */

function escapeHtml(value) {
  const div = document.createElement("div");

  div.textContent = value;

  return div.innerHTML;
}

/* ========================================
   12. STATISTICS
   ======================================== */

function updateStatistics() {
  const completed = tasks.filter((task) => task.completed).length;

  const active = tasks.filter((task) => !task.completed).length;

  const highPriority = tasks.filter(
    (task) => task.priority === "high" && !task.completed,
  ).length;

  totalTasks.textContent = tasks.length;

  activeTasks.textContent = active;

  completedTasks.textContent = completed;

  highPriorityTasks.textContent = highPriority;
}

/* ========================================
   13. OPEN ADD MODAL
   ======================================== */

function openAddModal() {
  editingTaskId = null;

  modalTitle.textContent = "Add Task";

  taskForm.reset();

  clearFormError();

  modal.showModal();

  taskTitleInput.focus();
}

/* ========================================
   14. OPEN EDIT MODAL
   ======================================== */

function openEditModal(taskId) {
  const task = tasks.find((currentTask) => currentTask.id === taskId);

  if (!task) {
    return;
  }

  editingTaskId = taskId;

  modalTitle.textContent = "Edit Task";

  taskTitleInput.value = task.title;

  taskCategoryInput.value = task.category;

  taskPriorityInput.value = task.priority;

  taskDateInput.value = task.dueDate;

  taskNotesInput.value = task.notes;

  clearFormError();

  modal.showModal();

  taskTitleInput.focus();
}

/* ========================================
   15. CLOSE MODAL
   ======================================== */

function closeModal() {
  modal.close();

  editingTaskId = null;

  taskForm.reset();

  clearFormError();
}

/* ========================================
   16. FORM ERROR
   ======================================== */

function showFormError(message) {
  formError.textContent = message;
}

function clearFormError() {
  formError.textContent = "";
}

/* ========================================
   17. SAVE TASK
   ======================================== */

function handleFormSubmit(event) {
  event.preventDefault();

  const title = taskTitleInput.value.trim();

  const category = taskCategoryInput.value;

  const priority = taskPriorityInput.value;

  const dueDate = taskDateInput.value;

  const notes = taskNotesInput.value.trim();

  if (!title) {
    showFormError("Please enter a task.");

    taskTitleInput.focus();

    return;
  }

  clearFormError();

  const taskData = {
    title,
    category,
    priority,
    dueDate,
    notes,
  };

  if (editingTaskId !== null) {
    updateTask(editingTaskId, taskData);
  } else {
    addTask(taskData);
  }

  saveTasks();

  renderTasks();

  updateStatistics();

  closeModal();
}

/* ========================================
   18. ADD TASK
   ======================================== */

function addTask(taskData) {
  const newTask = {
    id: Date.now(),

    ...taskData,

    completed: false,
  };

  tasks.unshift(newTask);
}

/* ========================================
   19. UPDATE TASK
   ======================================== */

function updateTask(taskId, taskData) {
  tasks = tasks.map((task) => {
    if (task.id !== taskId) {
      return task;
    }

    return {
      ...task,
      ...taskData,
    };
  });
}

/* ========================================
   20. TOGGLE COMPLETION
   ======================================== */

function toggleTask(taskId) {
  tasks = tasks.map((task) => {
    if (task.id !== taskId) {
      return task;
    }

    return {
      ...task,
      completed: !task.completed,
    };
  });

  saveTasks();

  renderTasks();

  updateStatistics();
}

/* ========================================
   21. DELETE TASK
   ======================================== */

function deleteTask(taskId) {
  const task = tasks.find((currentTask) => currentTask.id === taskId);

  if (!task) {
    return;
  }

  const confirmed = window.confirm(`Delete "${task.title}"?`);

  if (!confirmed) {
    return;
  }

  tasks = tasks.filter((currentTask) => currentTask.id !== taskId);

  saveTasks();

  renderTasks();

  updateStatistics();
}

/* ========================================
   22. CARD EVENT DELEGATION
   ======================================== */

function handleTaskAction(event) {
  const button = event.target.closest("[data-action]");

  if (!button) {
    return;
  }

  const action = button.dataset.action;

  const taskId = Number(button.dataset.id);

  if (action === "toggle") {
    toggleTask(taskId);
  }

  if (action === "edit") {
    openEditModal(taskId);
  }

  if (action === "delete") {
    deleteTask(taskId);
  }
}

/* ========================================
   23. STATUS FILTERS
   ======================================== */

function handleStatusFilter(event) {
  const clickedButton = event.currentTarget;

  currentFilter = clickedButton.dataset.filter;

  filterButtons.forEach((button) => {
    button.classList.toggle("active", button === clickedButton);
  });

  renderTasks();
}

/* ========================================
   24. EVENT LISTENERS
   ======================================== */

searchInput.addEventListener("input", renderTasks);

categoryFilter.addEventListener("change", renderTasks);

priorityFilter.addEventListener("change", renderTasks);

filterButtons.forEach((button) => {
  button.addEventListener("click", handleStatusFilter);
});

addTaskButton.addEventListener("click", openAddModal);

emptyAddButton.addEventListener("click", openAddModal);

modalCloseButton.addEventListener("click", closeModal);

cancelButton.addEventListener("click", closeModal);

taskForm.addEventListener("submit", handleFormSubmit);

taskList.addEventListener("click", handleTaskAction);
