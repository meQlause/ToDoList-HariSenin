let todos = [
  {
    text: "Meeting dengan tim marketing",
    completed: false,
    dateTime: "2025-11-10T10:00",
    priority: "high",
  },
  {
    text: "Review laporan keuangan Q3",
    completed: true,
    dateTime: "2025-11-07T14:00",
    priority: "medium",
  },
  {
    text: "Belanja kebutuhan bulanan",
    completed: false,
    dateTime: "2025-11-05T18:00",
    priority: "low",
  },
  {
    text: "Bayar tagihan listrik dan internet",
    completed: false,
    dateTime: "2025-11-08T09:00",
    priority: "high",
  },
  {
    text: "Belajar JavaScript advanced",
    completed: false,
    dateTime: "2025-11-12T20:00",
    priority: "medium",
  },
];

function formatDateTime(dateTimeStr) {
  if (!dateTimeStr) return "";
  const date = new Date(dateTimeStr);
  const options = {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  };
  return date.toLocaleDateString("id-ID", options);
}

function isOverdue(dateTimeStr) {
  if (!dateTimeStr) return false;
  const dueDate = new Date(dateTimeStr);
  const now = new Date();
  return dueDate < now;
}

function getPriorityText(priority) {
  const map = {
    high: "Tinggi",
    medium: "Sedang",
    low: "Rendah",
  };
  return map[priority] || priority;
}

function render() {
  const list = document.getElementById("todoList");
  const deleteAllBtn = document.getElementById("deleteAllBtn");

  if (todos.length === 0) {
    list.innerHTML =
      '<div class="empty-state">Belum ada tugas. Tambahkan tugas pertama Anda!</div>';
    deleteAllBtn.style.display = "none";
  } else {
    list.innerHTML = todos
      .map((todo, index) => {
        const overdue = !todo.completed && isOverdue(todo.dateTime);
        const overdueClass = overdue ? "overdue" : "";
        const completedClass = todo.completed ? "completed" : "";
        const priorityClass = `priority-${todo.priority}`;

        return `
                  <li class="todo-item ${completedClass} ${overdueClass} ${priorityClass}">
                      <div class="todo-header">
                          <input type="checkbox" class="checkbox" ${
                            todo.completed ? "checked" : ""
                          } 
                                 onchange="toggleTodo(${index})">
                          <span class="todo-text">${todo.text}</span>
                      </div>
                      <div class="todo-details">
                          ${
                            todo.dateTime
                              ? `
                              <div class="detail-item">
                                  📅 ${formatDateTime(todo.dateTime)}
                              </div>
                          `
                              : ""
                          }
                          <div class="detail-item">
                              <span class="priority-badge priority-${
                                todo.priority
                              }">
                                  ${getPriorityText(todo.priority)}
                              </span>
                          </div>
                          ${
                            overdue
                              ? '<span class="overdue-badge">OVERDUE</span>'
                              : ""
                          }
                      </div>
                      <div class="todo-footer">
                          <button class="btn-delete" onclick="deleteTodo(${index})">Hapus</button>
                      </div>
                  </li>
              `;
      })
      .join("");
    deleteAllBtn.style.display = "block";
  }
}

function addTodo() {
  const input = document.getElementById("todoInput");
  const dateTimeInput = document.getElementById("dateTimeInput");
  const priorityInput = document.getElementById("priorityInput");

  const text = input.value.trim();
  const dateTime = dateTimeInput.value;
  const priority = priorityInput.value;

  if (text) {
    todos.push({
      text: text,
      completed: false,
      dateTime: dateTime,
      priority: priority,
    });
    input.value = "";
    dateTimeInput.value = "";
    priorityInput.value = "medium";
    render();
  }
}

function toggleTodo(index) {
  todos[index].completed = !todos[index].completed;
  render();
}

function deleteTodo(index) {
  todos.splice(index, 1);
  render();
}

function deleteAll() {
  if (confirm("Yakin ingin menghapus semua tugas?")) {
    todos = [];
    render();
  }
}

document.getElementById("todoInput").addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    addTodo();
  }
});

setInterval(render, 60000);
