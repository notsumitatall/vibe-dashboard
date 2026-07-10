// --- To-Do List Functionality ---
const taskListElement = document.getElementById("task-list");
const addTaskBtn = document.getElementById("add-task-btn");
const newTaskInput = document.getElementById("new-task-input");

// Load tasks from local storage or set defaults
let tasks = JSON.parse(localStorage.getItem("vibe_tasks")) || [
  { text: "Review flip-flop excitation tables", completed: false },
  { text: "Study DSA", completed: false },
  { text: "Maths Assignment", completed: true },
];

// Save tasks to local storage
function saveTasks() {
  localStorage.setItem("vibe_tasks", JSON.stringify(tasks));
}

// Render tasks to the screen
function renderTasks() {
  taskListElement.innerHTML = ""; // Clear current list

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = `task-item ${task.completed ? "completed" : ""}`;

    // 1. The Checkbox Circle (Toggles completion)
    const icon = document.createElement("div");
    icon.className = task.completed ? "circle-check" : "circle";
    icon.innerHTML = task.completed ? "✓" : "";
    icon.style.cursor = "pointer";
    icon.addEventListener("click", () => {
      tasks[index].completed = !tasks[index].completed;
      saveTasks();
      renderTasks();
    });

    // 2. The Task Text (Double-click to edit)
    const textSpan = document.createElement("span");
    textSpan.className = "task-text";
    textSpan.textContent = task.text;
    textSpan.title = "Double-click to rename";

    textSpan.addEventListener("dblclick", () => {
      // Swap text for an input field
      const input = document.createElement("input");
      input.type = "text";
      input.className = "edit-task-input";
      input.value = task.text;

      // Function to save the new name
      const finishRename = () => {
        if (input.value.trim() !== "") {
          tasks[index].text = input.value.trim();
          saveTasks();
        }
        renderTasks(); // Re-render to show normal text again
      };

      // Save when clicking away or pressing Enter
      input.addEventListener("blur", finishRename);
      input.addEventListener("keypress", (e) => {
        if (e.key === "Enter") finishRename();
      });

      li.replaceChild(input, textSpan);
      input.focus();
    });

    // 3. The Delete Button
    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.innerHTML = "×";
    deleteBtn.title = "Delete task";
    deleteBtn.addEventListener("click", () => {
      tasks.splice(index, 1); // Removes 1 item at this index
      saveTasks();
      renderTasks();
    });

    // Put all the pieces together in the list item
    li.appendChild(icon);
    li.appendChild(textSpan);
    li.appendChild(deleteBtn);

    // Add the list item to the actual HTML list
    taskListElement.appendChild(li);
  });
}

// Show the input field when "+ Add task" is clicked
addTaskBtn.addEventListener("click", () => {
  addTaskBtn.style.display = "none";
  newTaskInput.style.display = "block";
  newTaskInput.focus();
});

// Add new task when Enter is pressed
newTaskInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    const text = newTaskInput.value.trim();
    if (text !== "") {
      tasks.push({ text: text, completed: false });
      saveTasks();
      renderTasks();
    }
    // Reset and hide input
    newTaskInput.value = "";
    newTaskInput.style.display = "none";
    addTaskBtn.style.display = "block";
  }
});

// Hide input if clicked outside
newTaskInput.addEventListener("blur", () => {
  if (newTaskInput.value.trim() === "") {
    newTaskInput.style.display = "none";
    addTaskBtn.style.display = "block";
  }
});

// Initial render
renderTasks();
