let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function displayTasks() {
  let taskList = document.getElementById("taskList");
  taskList.innerHTML = "";

  tasks.forEach((taskObj, index) => {
    let li = document.createElement("li");

    li.innerText = taskObj.text;

    if (taskObj.completed) {
      li.classList.add("completed");
    }

    // Mark complete
    li.onclick = () => {
      tasks[index].completed = !tasks[index].completed;
      saveTasks();
    };

    // Delete button
    let delBtn = document.createElement("button");
    delBtn.innerText = "X";
    delBtn.className = "delete-btn";

    delBtn.onclick = (e) => {
      e.stopPropagation();
      tasks.splice(index, 1);
      saveTasks();
    };

    li.appendChild(delBtn);
    taskList.appendChild(li);
  });
}

function addTask() {
  let input = document.getElementById("taskInput");
  let task = input.value.trim();

  if (task === "") return;

  tasks.push({ text: task, completed: false });
  input.value = "";

  saveTasks();
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  displayTasks();
}

displayTasks();