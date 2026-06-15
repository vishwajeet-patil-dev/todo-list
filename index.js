const todoContainer = document.getElementById("todo-container");
const addBtn = document.getElementById("add-btn");
const cancelBtn = document.getElementById("close-btn");
const todoInputContainer = document.getElementById("todo-input-container");
const saveBtn = document.getElementById("save-btn");
const todoTitle = document.getElementById("todo-title");
const todoDescriotion = document.getElementById("todo-description");
let editingTodoId = null;
// localStorage.removeItem("todos");
function renderTodo(todo) {
  const { title, description, completed } = todo;
  const border = completed ? "border-green-500" : "border-gray-500";
  const bgColor = completed ? "bg-green-300" : "bg-gray-300";
  const todoBox = document.createElement("div");
  todoBox.classList.add(
    "p-3",
    "rounded-lg",
    "border-2",
    border,
    bgColor,
    "flex",
    "gap-3",
    "items-start",
  );

  const checkBox = document.createElement("div");

  checkBox.addEventListener("click", () => {
    todo.completed = !todo.completed;
    saveTodos();
    refreshTodos();
    checkBox.classList.toggle("border-green-500");
    checkBox.classList.toggle("border-gray-500");
    checkBox.classList.toggle("bg-green-300");
    checkBox.classList.toggle("bg-gray-300");
  });

  checkBox.classList.add(
    "h-[20px]",
    "w-[20px]",
    "rounded-sm",
    "p-[1px]",
    "border-2",
    border,
    "shrink-0",
    "mt-1",
  );

  const checkIcon = document.createElement("div");
  checkIcon.classList.add("h-full", "w-full", "rounded-sm", "border-2", border);

  checkBox.appendChild(checkIcon);
  const content = document.createElement("div");
  content.classList.add("flex-1");

  const titleEl = document.createElement("h3");
  titleEl.textContent = title;
  titleEl.classList.add("text-lg", "font-semibold");

  const descriptionEl = document.createElement("p");
  descriptionEl.textContent = description;
  descriptionEl.classList.add("text-sm", "text-gray-700");

  const actions = document.createElement("div");
  actions.classList.add("flex", "gap-2");

  const editBtn = document.createElement("button");
  editBtn.innerHTML = '<i class="ri-edit-line"></i>';
  editBtn.classList.add("cursor-pointer");
  editBtn.addEventListener("click", () => {
    editingTodoId = todo.id;
    todoTitle.value = todo.title;
    todoDescriotion.value = todo.description;
    todoInputContainer.classList.remove("hidden");
  });

  const deleteBtn = document.createElement("button");
  deleteBtn.innerHTML = '<i class="ri-delete-bin-line"></i>';
  deleteBtn.classList.add("cursor-pointer", "text-red-500");
  deleteBtn.addEventListener("click", () => {
    const index = todos.findIndex((t) => t.id === todo.id);
    if (index !== -1) {
      todos.splice(index, 1);
      saveTodos();
      refreshTodos();
    }
  });

  actions.append(editBtn, deleteBtn);

  content.append(titleEl, descriptionEl);
  todoBox.append(checkBox, content, actions);
  todoContainer.prepend(todoBox);
  todoTitle.value = "";
  todoDescriotion.value = "";
}
function updateTodo(todo) {
  todos.splice(todos.indexOf(todo), 1);
  localStorage.setItem("todos", JSON.stringify(todos));
  // renderTodo(todo);
}
function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

function refreshTodos() {
  todoContainer.innerHTML = "";
  todos.forEach((todo) => {
    renderTodo(todo);
  });
}

const todos = JSON.parse(localStorage.getItem("todos")) || [];
todos.forEach((todo) => renderTodo(todo));

addBtn.addEventListener("click", () => {
  todoInputContainer.classList.remove("hidden");
});
cancelBtn.addEventListener("click", () => {
  todoInputContainer.classList.add("hidden");
});
saveBtn.addEventListener("click", () => {
  const title = todoTitle.value.trim();

  if (!title) {
    alert("Title is required");
    return;
  }

  if (editingTodoId) {
    const todo = todos.find((t) => t.id === editingTodoId);

    todo.title = todoTitle.value;
    todo.description = todoDescriotion.value;

    editingTodoId = null;
  } else {
    todos.unshift({
      id: Date.now(),
      title: todoTitle.value,
      description: todoDescriotion.value,
      completed: false,
    });
  }

  saveTodos();
  refreshTodos();

  todoInputContainer.classList.add("hidden");

  todoTitle.value = "";
  todoDescriotion.value = "";
});
