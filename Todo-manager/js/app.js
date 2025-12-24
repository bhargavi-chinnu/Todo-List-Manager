const addBtn = document.getElementById("addTask");
const taskInput = document.getElementById("taskInput");
const prioritySelect = document.getElementById("priority");
const categorySelect = document.getElementById("category");
const dueDateInput = document.getElementById("dueDate");
const themeToggle = document.getElementById("themeToggle");
const colorTheme = document.getElementById("colorTheme");
const filterStatus = document.getElementById("filterStatus");
const clearCompletedBtn = document.getElementById("clearCompleted");
const searchInput = document.getElementById("searchInput");
const sortBy = document.getElementById("sortBy");
const markAllCompleteBtn = document.getElementById("markAllComplete");

let tasks = getTasks();

/* ---------------- INITIAL LOAD ---------------- */
renderTasks(getFilteredTasks());
updateThemeToggleIcon();

/* ---------------- ADD TASK ---------------- */
addBtn.addEventListener("click", () => {
    const text = taskInput.value.trim();
    if (!text) return;

    tasks.push({
        id: Date.now(),
        text,
        priority: prioritySelect.value,
        category: categorySelect.value,
        dueDate: dueDateInput.value,
        createdAt: new Date().toISOString(),
        completed: false
    });

    saveTasks(tasks);
    renderTasks(getFilteredTasks());

    taskInput.value = "";
    dueDateInput.value = "";
});

/* ---------------- DELETE TASK ---------------- */
function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks(tasks);
    renderTasks(getFilteredTasks());
}

/* ---------------- TOGGLE COMPLETE ---------------- */
function toggleComplete(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks(tasks);
    renderTasks(getFilteredTasks());
}

/* ---------------- EDIT TASK ---------------- */
function editTask(index) {
    const newText = prompt("Edit task:", tasks[index].text);
    if (newText && newText.trim()) {
        tasks[index].text = newText.trim();
        saveTasks(tasks);
        renderTasks(getFilteredTasks());
    }
}

/* ---------------- MARK ALL PENDING COMPLETE ---------------- */
function markAllComplete() {
    tasks.forEach(task => {
        if (!task.completed) task.completed = true;
    });
    saveTasks(tasks);
    renderTasks(getFilteredTasks());
}

/* ---------------- CLEAR COMPLETED ---------------- */
function clearCompleted() {
    tasks = tasks.filter(task => !task.completed);
    saveTasks(tasks);
    renderTasks(getFilteredTasks());
}

/* ---------------- FILTER + SEARCH ---------------- */
function getFilteredTasks() {
    let filtered = [...tasks];

    if (filterStatus.value === "pending") {
        filtered = filtered.filter(t => !t.completed);
    } else if (filterStatus.value === "completed") {
        filtered = filtered.filter(t => t.completed);
    }

    const search = searchInput.value.toLowerCase();
    if (search) {
        filtered = filtered.filter(t =>
            t.text.toLowerCase().includes(search)
        );
    }

    // Sorting
    const sort = sortBy.value;
    if (sort === "priority") {
        const priorityOrder = { High: 3, Medium: 2, Low: 1 };
        filtered.sort((a, b) => priorityOrder[b.priority] - priorityOrder[a.priority]);
    } else if (sort === "dueDate") {
        filtered.sort((a, b) => {
            if (!a.dueDate && !b.dueDate) return 0;
            if (!a.dueDate) return 1;
            if (!b.dueDate) return -1;
            return new Date(a.dueDate) - new Date(b.dueDate);
        });
    } else if (sort === "added") {
        filtered.sort((a, b) => a.id - b.id);
    }

    return filtered;
}

/* ---------------- THEME TOGGLE ---------------- */
themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-theme");
    document.body.classList.toggle("light-theme");
    updateThemeToggleIcon();
});

function updateThemeToggleIcon() {
    themeToggle.textContent =
        document.body.classList.contains("dark-theme")
            ? "☀️ Light"
            : "🌙 Dark";
}

/* ---------------- COLOR THEMES ---------------- */
colorTheme.addEventListener("change", (e) => {
    const mode = document.body.classList.contains("dark-theme")
        ? "dark-theme"
        : "light-theme";

    document.body.className = mode;
    document.body.classList.add(e.target.value);
});

/* ---------------- EVENT LISTENERS ---------------- */
filterStatus.addEventListener("change", () => {
    renderTasks(getFilteredTasks());
});

sortBy.addEventListener("change", () => {
    renderTasks(getFilteredTasks());
});

searchInput.addEventListener("input", () => {
    renderTasks(getFilteredTasks());
});

markAllCompleteBtn.addEventListener("click", markAllComplete);

clearCompletedBtn.addEventListener("click", clearCompleted);
