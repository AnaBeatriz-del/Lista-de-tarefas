const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');

//carregar tarefas do localstorage ao iniciar
window.onload = () => {
    const savedTasks = JSON.parse(localStorage.getItem('tasks')) || [];
    savedTasks.forEach(task => addTaskToDOM(task.text, task.done));
};

addTaskBtn.addEventListener('click', () => {
    const taskText = taskInput.value.trim();
    if (taskText !== '') {
        addTaskToDOM(taskText);
        taskInput.value = '';
        saveTasks();
    }
});

function addTaskToDOM(text, done = false) {
    const li = document.createElement('li');
    li.textContent = text;
    if (done) li.classList.add('done');

    li.addEventListener('click', () => {
        li.classList.toggle('done');
        saveTasks();
    });

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'X';
    deleteBtn.className = 'delete';
    deleteBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        li.remove();
        saveTasks();
    });

    li.appendChild(deleteBtn);
    taskList.appendChild(li);
}

function saveTasks() {
    const tasks = [];
    document.querySelectorAll('li').forEach(li => {
        tasks.push({ text: li.firstChild.textContent, done: li.classList.contains('done')});
    });
    localStorage.setItem('tasks', JSON.stringify(tasks));
}