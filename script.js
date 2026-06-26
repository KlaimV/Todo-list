const inputBox = document.getElementById("task-input");
const listContainer = document.getElementById("task-list");
const taskCounter = document.getElementById("task-count");

function addTask() {
  if (inputBox.value.trim() === '') {
    alert("You must write something!");
  } 
  else {
    let li = document.createElement("li");
    li.innerHTML = inputBox.value;
    
    let span = document.createElement("span");
    span.innerHTML = "\u00D7";
    
    li.appendChild(span);
    listContainer.appendChild(li);
    
    inputBox.value = "";
    saveTasks();
    updateTaskCount();
  }
}

listContainer.addEventListener("click", function(e) {
  if (e.target.tagName === "LI") {
    e.target.classList.toggle("checked");
    saveTasks();
    updateTaskCount()
  }
  else if (e.target.tagName === "SPAN") {
    e.target.parentElement.remove();
    saveTasks();
    updateTaskCount()
  }
});

function saveTasks() {
  localStorage.setItem("tasks", listContainer.innerHTML);
}

function loadTasks() {
  const savedTasks = localStorage.getItem("tasks");
  if (savedTasks) {
    listContainer.innerHTML = savedTasks;
  }
  updateTaskCount()
}
function updateTaskCount() {
  const taskCount = listContainer.getElementsByTagName("li").length;
  taskCounter.textContent = `Total Tasks: ${taskCount}`;
}

loadTasks();