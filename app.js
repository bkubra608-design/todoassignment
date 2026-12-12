
   let taskInput = document.querySelector("#taskInput");
let ol = document.querySelector("ol")

const tasks = [];

function renderTasks(){
    ol.innerHTML = "";
    for (let i = 0; i < tasks.length; i++){
        ol.innerHTML += `<li>${tasks[i]} <button onclick="deleteTask(` + i + `)">Delete</button> + <button onclick="editTask(` + i + `)">Edit</button> </li>`;
    
    }
}
 
function addTasks(){
    tasks.push(taskInput.value);
    renderTasks();
    taskInput.value = "";
}

function deleteTask(index){
    tasks.splice(index, 1);
    renderTasks();
}

function editTask(index){
    const newValue = prompt("Edit your Task:", tasks[index]);
    if (newValue != null){
        tasks[index] = newValue;
        renderTasks(); 
    }
}

