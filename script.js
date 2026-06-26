const inputBox = document.getElementById("task-input");
const listContainer = document.getElementById("task-list");
function addTask() {
  if (inputBox.value === '') {
    alert("You must write something!");
  } 
  else {
    let li = document.createElement("li");
    li.innerHTML = inputBox.value;
    listContainer.appendChild(li);
  
  }
  inputBox.value = "";
}