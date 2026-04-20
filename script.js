// Load tasks from localStorage
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Add Task
function addTask() {
  const input = document.getElementById("task-input");
  const text = input.value.trim();

  if (!text) return;

  const task = {
    id: Date.now(),
    text: text,
    completed: false
  };

  tasks.push(task);
  input.value = "";
  save();
}

// Toggle Complete
function toggleTask(id) {
  tasks = tasks.map(task =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );
  save();
}

// Delete Task
function deleteTask(id) {
  tasks = tasks.filter(task => task.id !== id);
  save();
}

// Edit Task
function editTask(id) {
  const newText = prompt("Edit your task:");

  if (newText === null || newText.trim() === "") return;

  tasks = tasks.map(task =>
    task.id === id ? { ...task, text: newText.trim() } : task
  );

  save();
}

// Save to localStorage + render
function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  render();
}

// Render UI
function render() {
  const list = document.getElementById("task-list");
  list.innerHTML = "";

  let active = 0;
  let completed = 0;

  tasks.forEach(task => {
    const li = document.createElement("li");

    if (task.completed) {
      li.classList.add("completed");
      completed++;
    } else {
      active++;
    }

    li.innerHTML = `
      <div class="circle"></div>
      <span>${task.text}</span>

      <div class="actions">
        <button onclick="editTask(${task.id})">✏️</button>
        <button onclick="deleteTask(${task.id})">🗑️</button>
      </div>
    `;

    // Toggle only when NOT clicking buttons
    li.onclick = (e) => {
      if (e.target.tagName !== "BUTTON") {
        toggleTask(task.id);
      }
    };

    list.appendChild(li);
  });

  // Update counters
  document.getElementById("active").textContent = active + " active";
  document.getElementById("completed").textContent = completed + " completed";
  document.getElementById("status").textContent = active + " tasks pending";
}

// Enter key support
document.getElementById("task-input").addEventListener("keydown", function(e) {
  if (e.key === "Enter") {
    addTask();
  }
});

// Initial render
render();