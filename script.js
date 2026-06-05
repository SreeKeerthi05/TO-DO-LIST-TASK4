let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks(){
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks(){

    const taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    tasks.forEach((task,index)=>{

        const li = document.createElement("li");

        if(task.completed){
            li.classList.add("completed");
        }

        li.innerHTML = `
            <strong>${task.name}</strong><br>
            ${task.date}
            <div class="task-buttons">
                <button onclick="completeTask(${index})">✓ Complete</button>
                <button onclick="editTask(${index})">✏ Edit</button>
                <button onclick="deleteTask(${index})">🗑 Delete</button>
            </div>
        `;

        taskList.appendChild(li);
    });
}

function addTask(){

    const taskInput = document.getElementById("taskInput");
    const taskDate = document.getElementById("taskDate");

    if(taskInput.value === ""){
        alert("Enter a task");
        return;
    }

    tasks.push({
        name: taskInput.value,
        date: taskDate.value,
        completed:false
    });

    saveTasks();
    renderTasks();

    taskInput.value="";
    taskDate.value="";
}

function completeTask(index){
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    renderTasks();
}

function editTask(index){

    const newTask = prompt(
        "Edit Task",
        tasks[index].name
    );

    if(newTask){
        tasks[index].name = newTask;
        saveTasks();
        renderTasks();
    }
}

function deleteTask(index){

    tasks.splice(index,1);

    saveTasks();
    renderTasks();
}

renderTasks();