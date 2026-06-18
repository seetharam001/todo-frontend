const API_URL = "https://todo-backend-0dk0.onrender.com/api/todos";
async function loadTasks() {

    const response = await fetch(API_URL);
    const tasks = await response.json();

    const taskList = document.getElementById("taskList");

    taskList.innerHTML = "";

    tasks.forEach(task => {

        taskList.innerHTML += `
            <div class="task">

                <div class="task-left">

                    <input
                        type="checkbox"
                        ${task.completed ? "checked" : ""}
                        onchange="toggleCompleted(${task.id}, this.checked)">

                    <div class="task-content">
                        <h3>${task.title}</h3>
                        <p>${task.description}</p>
                    </div>

                </div>

                <div class="task-actions">

                    <button
                        class="edit-btn"
                        onclick="editTask(${task.id}, '${task.title.replace(/'/g, "\\'")}', '${task.description.replace(/'/g, "\\'")}')">
                        Edit
                    </button>

                    <button
                        class="delete-btn"
                        onclick="deleteTask(${task.id})">
                        Delete
                    </button>

                </div>

            </div>
        `;
    });
}

async function addTask() {

    const title = document.getElementById("title").value.trim();
    const description = document.getElementById("description").value.trim();

    if (!title) {
        alert("Title cannot be empty");
        return;
    }

    await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            title,
            description
        })
    });

    document.getElementById("title").value = "";
    document.getElementById("description").value = "";

    loadTasks();
}

async function deleteTask(id) {

    await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    });

    loadTasks();
}

async function toggleCompleted(id, completed) {

    const response = await fetch(`${API_URL}/${id}`);
    const task = await response.json();

    task.completed = completed;

    await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(task)
    });

    loadTasks();
}

async function editTask(id, currentTitle, currentDescription) {

    const title = prompt("Edit title:", currentTitle);

    if (title === null || !title.trim()) {
        return;
    }

    const description = prompt("Edit description:", currentDescription);

    if (description === null) {
        return;
    }

    const response = await fetch(`${API_URL}/${id}`);
    const task = await response.json();

    task.title = title.trim();
    task.description = description.trim();

    await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(task)
    });

    loadTasks();
}

document.getElementById("addBtn").addEventListener("click", addTask);

loadTasks();