const taskInput = document.getElementById("taskInput");
const pendingTasks = document.getElementById("pendingTasks");
const completedTasks = document.getElementById("completedTasks");

function getCurrentDateTime() {
    const now = new Date();
    return now.toLocaleString();
}

function addTask() {
    const taskText = taskInput.value.trim();
    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    const li = document.createElement("li");

    const taskInfo = document.createElement("div");
    taskInfo.className = "task-info";
    taskInfo.innerHTML = `<strong>${taskText}</strong>
        <div class="task-time">Added: ${getCurrentDateTime()}</div>`;

    const buttons = document.createElement("div");
    buttons.className = "buttons";

    const completeBtn = document.createElement("button");
    completeBtn.textContent = "✔";
    completeBtn.className = "complete-btn";
    completeBtn.onclick = () => completeTask(li, taskText);

    const editBtn = document.createElement("button");
    editBtn.textContent = "✏";
    editBtn.className = "edit-btn";
    editBtn.onclick = () => editTask(taskInfo);

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "🗑";
    deleteBtn.className = "delete-btn";
    deleteBtn.onclick = () => li.remove();

    buttons.append(completeBtn, editBtn, deleteBtn);
    li.append(taskInfo, buttons);
    pendingTasks.appendChild(li);

    taskInput.value = "";
}

function completeTask(taskItem, taskText) {
    taskItem.remove();

    const li = document.createElement("li");

    const taskInfo = document.createElement("div");
    taskInfo.className = "task-info";
    taskInfo.innerHTML = `<strong>${taskText}</strong>
        <div class="task-time">Completed: ${getCurrentDateTime()}</div>`;

    const buttons = document.createElement("div");
    buttons.className = "buttons";

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "🗑";
    deleteBtn.className = "delete-btn";
    deleteBtn.onclick = () => li.remove();

    buttons.append(deleteBtn);
    li.append(taskInfo, buttons);
    completedTasks.appendChild(li);
}

function editTask(taskInfo) {
    const newTask = prompt("Edit task:", taskInfo.querySelector("strong").textContent);
    if (newTask) {
        taskInfo.querySelector("strong").textContent = newTask;
    }
}