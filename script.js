const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const pendingList = document.getElementById("pendingList");
const completedList = document.getElementById("completedList");
const pendingEmpty = document.getElementById("pendingEmpty");
const completedEmpty = document.getElementById("completedEmpty");

function updateEmptyMessages() {
  pendingEmpty.style.display = pendingList.children.length ? "none" : "block";
  completedEmpty.style.display = completedList.children.length ? "none" : "block";
}

function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === "") return;

  const li = document.createElement("li");
  li.textContent = taskText;

  const actions = document.createElement("div");
  actions.className = "actions";

  const completeBtn = document.createElement("button");
  completeBtn.textContent = "✔";
  completeBtn.className = "complete";
  completeBtn.onclick = () => completeTask(li);

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "🗑";
  deleteBtn.className = "delete";
  deleteBtn.onclick = () => li.remove();

  actions.appendChild(completeBtn);
  actions.appendChild(deleteBtn);

  li.appendChild(actions);
  pendingList.appendChild(li);

  taskInput.value = "";
  updateEmptyMessages();
}

function completeTask(li) {
  li.classList.add("completed");
  const actions = li.querySelector(".actions");
  actions.querySelector(".complete").remove(); // remove complete button
  completedList.appendChild(li);
  updateEmptyMessages();
}

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    addTask();
  }
});

updateEmptyMessages();
