// Get references
const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const clearBtn = document.getElementById("clearBtn");
const taskList = document.getElementById("taskList");
const emptyMsg = document.getElementById("emptyMsg");

// ❌ BUG #3: clearAllTasks() existed but wasn’t linked to Clear button
// ✅ FIXED: Function clears and restores empty message
function clearAllTasks() {
  taskList.innerHTML = '<p id="emptyMsg">No tasks yet.</p>';
}

// Add new task
addBtn.addEventListener("click", function () {
  const task = input.value.trim();

  // ❌ BUG #6: Condition was `task.length >= 0` (always true)
// ✅ FIXED: Trim input and block empty tasks
  if (task === "") {
    alert("Please enter a task!");
    return;
  }

  // Remove "No tasks yet" message if present
  if (document.getElementById("emptyMsg")) {
    taskList.innerHTML = "";
  }

  // ❌ BUG #2: Used innerText which showed "<br>" literally
  // ✅ FIXED: Use innerHTML to append with markup
  taskList.innerHTML += `<div class="task">${task}</div>`;

  // ❌ BUG #8: Used input.innerText = "" (wrong property)
  // ✅ FIXED: Use input.value = "" and also re-focus
  input.value = "";
  input.focus();
});

// ✅ BUG #3 (part 2): Connect Clear button to the function
clearBtn.addEventListener("click", clearAllTasks);
