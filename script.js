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
    li.addEventListener("click", function() {
      li.classList.toggle("checked");
    });
    let span = document.createElement("span");
    span.innerHTML = "\u00D7";
    li.appendChild(span);
    span.addEventListener("click", function() {
      li.remove();
    }
  
  
  );
  inputBox.value = "";
}; 
}