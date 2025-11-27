const API = "https://68dc4ed07cd1948060a9fc15.mockapi.io/tareas";

const form = document.getElementById("task-form");
const list = document.getElementById("tasks-list");
const input = document.getElementById("task-input");

async function cargarTarea() {
    const res = await fetch(API);
    const tasks = await res.json();

    tasks.forEach(tarea => renderTask(tarea));
}

cargarTarea();

function renderTask(task) {
    const li = document.createElement("li");
    li.classList.add("task");
    if (task.completed) li.classList.add("complete");

    li.dataset.id = task.id;

    li.innerHTML = `
        <span class="task-text">${task.text}</span>
        <div class="task-actions">
            <button class="done-btn">✔</button>
            <button class="delete-btn">✖</button>
        </div>
    `;

    list.appendChild(li);
}

form.addEventListener("submit", async function(e) {
    e.preventDefault();

    const text = input.value.trim();
    if (text === "") return;

    const newTask = {
        text: text,
        completed: false
    };

    const res = await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newTask)
    });

    const savedTask = await res.json();

    renderTask(savedTask);

    input.value = "";
});

list.addEventListener("click", async function(e) {

    if (e.target.classList.contains("delete-btn")) {
        const li = e.target.closest("li");
        const id = li.dataset.id;

        await fetch(`${API}/${id}`, { method: "DELETE" });

        li.remove();
    }

    if (e.target.classList.contains("done-btn")) {
        const li = e.target.closest("li");
        const id = li.dataset.id;
        const isComplete = li.classList.contains("complete");

        await fetch(`${API}/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ completed: !isComplete })
        });

        li.classList.toggle("complete");
    }
});
