
const todoData = {
    nextId: 4,
    items: [
        { id: 1, title: "Belajar Tag HTML dasar", description: "Heading, paragraf, list, form", completed: true },
        { id: 2, title: "Belajar Jarkom", description: "Model OSI dan TCP/IP", completed: false },
        { id: 3, title: "Belajar Pemrograman Berbasis Objek", description: "Class, object, inheritance", completed: false }
    ]
};

let editingId = null; 

const todoList = document.getElementById("todo-list");
const emptyMessage = document.getElementById("empty-message");
const form = document.getElementById("todo-form");
const titleInput = document.getElementById("todo-title");
const descInput = document.getElementById("todo-desc");
const submitBtn = document.getElementById("submit-btn");
const cancelBtn = document.getElementById("cancel-btn");
const formTitle = document.getElementById("form-title");
const themeToggle = document.getElementById("theme-toggle");


function renderTodos() {
    todoList.innerHTML = "";

    todoData.items.forEach(function (todo) {
        const li = document.createElement("li");
        li.className = "todo-item" + (todo.completed ? " finished" : "");
        li.dataset.id = todo.id;

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.className = "todo-check";
        checkbox.checked = todo.completed;

        const content = document.createElement("div");
        content.className = "todo-content";
        const title = document.createElement("p");
        title.className = "todo-title";
        title.textContent = todo.title;
        const desc = document.createElement("small");
        desc.textContent = todo.description;
        content.appendChild(title);
        content.appendChild(desc);

        const actions = document.createElement("div");
        actions.className = "todo-actions";
        const editBtn = document.createElement("button");
        editBtn.type = "button";
        editBtn.className = "btn-edit";
        editBtn.textContent = "Edit";
        const deleteBtn = document.createElement("button");
        deleteBtn.type = "button";
        deleteBtn.className = "btn-delete";
        deleteBtn.textContent = "Delete";
        actions.appendChild(editBtn);
        actions.appendChild(deleteBtn);

        li.appendChild(checkbox);
        li.appendChild(content);
        li.appendChild(actions);
        todoList.appendChild(li);
    });

    emptyMessage.classList.toggle("hidden", todoData.items.length > 0);
}

function findTodo(id) {
    return todoData.items.find(function (t) { return t.id === id; });
}

function resetForm() {
    editingId = null;
    form.reset();
    formTitle.textContent = "Tambah Task";
    submitBtn.textContent = "Add";
    cancelBtn.classList.add("hidden");
}

form.addEventListener("submit", function (e) {
    e.preventDefault();
    const title = titleInput.value.trim();
    const description = descInput.value.trim();
    if (!title || !description) return;

    if (editingId === null) {
        todoData.items.push({
            id: todoData.nextId++,
            title: title,
            description: description,
            completed: false
        });
    } else {
        const todo = findTodo(editingId);
        todo.title = title;
        todo.description = description;
    }

    resetForm();
    renderTodos();
});

cancelBtn.addEventListener("click", resetForm);

todoList.addEventListener("click", function (e) {
    const li = e.target.closest(".todo-item");
    if (!li) return;
    const id = Number(li.dataset.id);

    if (e.target.classList.contains("btn-delete")) {
        todoData.items = todoData.items.filter(function (t) { return t.id !== id; });
        if (editingId === id) resetForm();
        renderTodos();
    }

    if (e.target.classList.contains("btn-edit")) {
        const todo = findTodo(id);
        editingId = id;
        titleInput.value = todo.title;
        descInput.value = todo.description;
        formTitle.textContent = "Edit Task";
        submitBtn.textContent = "Save";
        cancelBtn.classList.remove("hidden");
        titleInput.focus();
    }
});

todoList.addEventListener("change", function (e) {
    if (!e.target.classList.contains("todo-check")) return;
    const id = Number(e.target.closest(".todo-item").dataset.id);
    findTodo(id).completed = e.target.checked;
    renderTodos();
});

themeToggle.addEventListener("click", function () {
    const isDark = document.body.classList.toggle("dark");
    themeToggle.textContent = isDark ? "☀️ Light Mode" : "🌙 Dark Mode";
});

renderTodos();
