document.addEventListener('DOMContentLoaded', () => {
    const taskInput = document.getElementById('taskInput');
    const addTaskButton = document.getElementById('addTaskButton');
    const taskList = document.getElementById('taskList');

    // Function to add a new task
    function addTask() {
        const taskText = taskInput.value.trim(); // Get value and remove whitespace

        if (taskText === '') {
            alert('Please enter a task!'); // Alert if input is empty
            return;
        }

        // Create new list item (li)
        const listItem = document.createElement('li');

        // Create span for task text
        const taskSpan = document.createElement('span');
        taskSpan.textContent = taskText;
        taskSpan.classList.add('task-text');
        taskSpan.addEventListener('click', () => {
            listItem.classList.toggle('completed'); // Toggle 'completed' class on click
        });

        // Create delete button
        const deleteButton = document.createElement('button');
        deleteButton.textContent = '✖'; // Cross icon
        deleteButton.classList.add('delete-button');
        deleteButton.addEventListener('click', () => {
            taskList.removeChild(listItem); // Remove the task when button is clicked
        });

        // Append elements to the list item
        listItem.appendChild(taskSpan);
        listItem.appendChild(deleteButton);

        // Append the new list item to the task list
        taskList.appendChild(listItem);

        // Clear the input field
        taskInput.value = '';
        taskInput.focus(); // Keep focus on input for quick entry
    }

    // Add task when button is clicked
    addTaskButton.addEventListener('click', addTask);

    // Add task when Enter key is pressed in the input field
    taskInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            addTask();
        }
    });
});