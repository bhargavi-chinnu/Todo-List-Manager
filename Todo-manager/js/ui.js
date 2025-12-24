const taskList = document.getElementById("taskList");

function renderTasks(tasks) {
    taskList.innerHTML = "";

    const priorityIcons = {
        High: "🔥",
        Medium: "⚠️",
        Low: "📝"
    };

    const categoryIcons = {
        Work: "💼",
        Personal: "🏠",
        Shopping: "🛒",
        Other: "❓"
    };

    tasks.forEach((task, index) => {
        const li = document.createElement("li");

        // priority class for color border
        const priorityClass = task.priority.toLowerCase();

        li.className = `task ${priorityClass} ${task.completed ? "done" : ""}`;

        li.innerHTML = `
            <div>
                <input type="checkbox"
                    ${task.completed ? "checked" : ""}
                    onchange="toggleComplete(${index})">

                <strong>${task.text}</strong>

                <small>
                    ${priorityIcons[task.priority]} ${task.priority} |
                    ${categoryIcons[task.category]} ${task.category}
                </small>

                ${task.dueDate ? `<small>📅 Due: ${new Date(task.dueDate).toLocaleString()}</small>` : ""}
                <small>🕒 Created: ${new Date(task.createdAt).toLocaleString()}</small>
            </div>

            <div>
                <button class="edit-btn" onclick="editTask(${index})">✏️</button>
                <button onclick="deleteTask(${index})">🗑️</button>
            </div>
        `;

        taskList.appendChild(li);
    });
}
