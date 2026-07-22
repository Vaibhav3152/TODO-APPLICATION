const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');


function addTodo() {
    const taskText = taskInput.value.trim();
    if (taskText === "") {
        alert("Please enter a valid task!");
        return;}
    const newTask = {
        id: Date.now(), 
        text: taskText,
        completed: false};
    tasks.push(newTask);
    RenderTodo();
    taskInput.value = "";
}

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
addBtn.addEventListener('click', addTodo);
taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTodo();
    }
});
document.addEventListener('DOMContentLoaded', renderTodo);

function renderTodo() {
    todoList.innerHTML = "";
    if (tasks.length === 0) {
        todoList.innerHTML = "<p style='text-align: center; color: #777;'>No tasks yet. Add one above!</p>";
        return;
    }
    tasks.forEach((task, index) => {
        const todoItem = createTodoItem(task, index);
        todoList.appendChild(todoItem);
    });
}

function createTodoItem(task, index) {
    const li = document.createElement('li');
    if (task.completed) {
        li.classList.add('completed');
    }
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = task.completed;
    checkbox.classList.add('complete-checkbox');
    checkbox.addEventListener('change', () => toggleComplete(index));

    const span = document.createElement('span');
    span.classList.add('task-text');
    span.textContent = task.text;

    const btnContainer = document.createElement('div');
    btnContainer.classList.add('action-buttons');

    const editBtn = document.createElement('button');
    editBtn.classList.add('edit-btn');
    editBtn.textContent = 'Edit';
    editBtn.addEventListener('click', () => editTask(index));

    const deleteBtn = document.createElement('button');
    deleteBtn.classList.add('delete-btn');
    deleteBtn.textContent = 'Delete';
    deleteBtn.addEventListener('click', () => deleteTask(index));
    
    btnContainer.appendChild(editBtn);
    btnContainer.appendChild(deleteBtn);

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(btnContainer);

    return li;
}

function deleteTask(index) {
    tasks.splice(index, 1);
    RenderTodo();
}

function editTask(index) {
    const currentText = tasks[index].text;
    const updatedText = prompt("Modify your task:", currentText);

    if (updatedText !== null) {
        const trimmedText = updatedText.trim();
        if (trimmedText !== "") {
            tasks[index].text = trimmedText;
            RenderTodo();
        } else {
            alert("Task text cannot be empty!");
        }
    }
}

function toggleComplete(index) {
    tasks[index].completed = !tasks[index].completed;
    RenderTodo();
}

function saveToLocalStorage() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function RenderTodo() {
    saveToLocalStorage();
    renderTodo();
}