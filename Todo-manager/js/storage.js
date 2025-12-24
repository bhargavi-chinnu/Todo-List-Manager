function getTasks() {
    const stored = JSON.parse(localStorage.getItem("tasks")) || [];

    return stored.map(task => ({
        id: task.id || Date.now() + Math.random(), // unique id for old tasks
        text: task.text || "",
        priority: task.priority || "Medium",
        category: task.category || "Other",
        dueDate: task.dueDate || "",        createdAt: task.createdAt || new Date().toISOString(),        completed: task.completed === true
    }));
}

function saveTasks(tasks) {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}
