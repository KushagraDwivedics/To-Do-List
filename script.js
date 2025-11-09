    const inputTask = document.getElementById("input-task");
    const addBtn = document.getElementById("add-btn");
    const tasksList = document.getElementById("tasks-list");
    const clearBtn = document.getElementById("clear-btn");


    function addTask() {
        const taskText = inputTask.value;

        if (taskText === "") {
            alert("Please enter a task!");
            return;
        }


        const listItem = document.createElement('li');


        listItem.innerHTML = `
                <div class="task-content">
                    <input type="checkbox" class="task-checkbox">
                    <span class="task-text">${taskText}</span>
                </div>
                <button class="delete-btn">Delete</button>
            `;




        const checkbox = listItem.querySelector('.task-checkbox');
        checkbox.addEventListener('change', function() {

            listItem.classList.toggle('completed');
        });


        const deleteBtn = listItem.querySelector('.delete-btn');
        deleteBtn.addEventListener('click', function() {

            tasksList.removeChild(listItem);
        });


        tasksList.appendChild(listItem);


        inputTask.value = '';
    }


    function clearAllTasks() {
        if (confirm("Are you sure you want to clear All tasks?")) {

            tasksList.innerHTML = '';
        }
    }


    addBtn.addEventListener('click', addTask);

    clearBtn.addEventListener('click', clearAllTasks);
