const inputBox = document.getElementById("task-input");
const listContainer = document.getElementById("task-list");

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
  }
}

listContainer.addEventListener("click", function(e) {
  if (e.target.tagName === "LI") {
    e.target.classList.toggle("checked");
    saveTasks();
  }
  else if (e.target.tagName === "SPAN") {
    e.target.parentElement.remove();
    saveTasks();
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
}

loadTasks();