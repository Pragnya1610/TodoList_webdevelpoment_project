// 1. Select DOM elements
const taskInput = document.getElementById('task-input');
const addBtn = document.getElementById('add-btn');
const taskList = document.getElementById('task-list');

// 2. Function to add a task
function addTask() {
    const taskText = taskInput.value.trim();

    // Prevent adding empty tasks
    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    // Create the <li> element
    const li = document.createElement('li');
    li.innerText = taskText;

    // Create the Delete button inside the <li>
    const deleteBtn = document.createElement('button');
    deleteBtn.innerText = 'Delete';
    deleteBtn.classList.add('delete-btn');
    li.appendChild(deleteBtn);

    // Event listener to toggle complete status
    li.addEventListener('click', function(e) {
        // Ensure we aren't triggering this when clicking the delete button itself
        if (e.target !== deleteBtn) {
            li.classList.toggle('completed');
        }
    });

    // Event listener to remove the task
    deleteBtn.addEventListener('click', function() {
        li.remove();
    });

    // Append the new task to the list
    taskList.appendChild(li);

    // Clear the input field for the next task
    taskInput.value = "";
}

// 3. Attach event listeners
addBtn.addEventListener('click', addTask);

// Allow pressing 'Enter' to add a task
taskInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addTask();
    }
});