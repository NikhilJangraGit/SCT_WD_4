function addTask() {
    const taskInput = document.getElementById("task");
    const dateTimeInput = document.getElementById("datetime");
    const taskText = taskInput.value.trim();
    const taskDateTime = dateTimeInput.value;

    if (taskText === "") {
    alert("Please enter a task!");
    return;
    }

    const li = document.createElement("li");
    li.innerHTML = `
    <div>
        <span>${taskText}</span>
        ${taskDateTime ? `<small>⏰ ${new Date(taskDateTime).toLocaleString()}</small>` : ""}
    </div>
    <div class="actions">
        <button onclick="toggleComplete(this)">✔</button>
        <button onclick="editTask(this)">✏</button>
        <button onclick="deleteTask(this)">🗑</button>
    </div>
    `;
    document.getElementById("taskList").appendChild(li);

    taskInput.value = "";
    dateTimeInput.value = "";
}

function toggleComplete(button) {
    const li = button.closest("li");
    li.classList.toggle("completed");
}

function editTask(button) {
    const li = button.closest("li");
    const taskText = li.querySelector("span").innerText;
    const newText = prompt("Edit task:", taskText);
    if (newText !== null && newText.trim() !== "") {
    li.querySelector("span").innerText = newText;
    }
}

function deleteTask(button) {
    const li = button.closest("li");
    li.remove();
}
