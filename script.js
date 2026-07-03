const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

displayTasks();

function addTask() {

    const text = taskInput.value.trim();

    if(text === ""){
        alert("Enter a task");
        return;
    }

    tasks.push({
        text:text,
        completed:false
    });

    saveTasks();
    displayTasks();

    taskInput.value="";
}

function displayTasks(){

    taskList.innerHTML="";

    tasks.forEach((task,index)=>{

        const li=document.createElement("li");

        if(task.completed){
            li.classList.add("completed");
        }

        li.innerHTML=`
            <span onclick="toggleTask(${index})">${task.text}</span>
            <button class="delete" onclick="deleteTask(${index})">Delete</button>
        `;

        taskList.appendChild(li);

    });

}

function toggleTask(index){

    tasks[index].completed=!tasks[index].completed;

    saveTasks();

    displayTasks();

}

function deleteTask(index){

    tasks.splice(index,1);

    saveTasks();

    displayTasks();

}

function saveTasks(){

    localStorage.setItem("tasks",JSON.stringify(tasks));

}