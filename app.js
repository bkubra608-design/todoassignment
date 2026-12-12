let newtodo =document.querySelector("#newtodo");
let ol = document.querySelector("ol");

let todoTasks = [];

function renderTasks(){
ol.innerHTML = "";

for (let i = 0; i < todoTasks.length; i++) {
    ol.innerHTML += `<li>${todoTasks[i]} +
    <button onclick = deleteTask(`+ i +`)> Delete </button> +
    <button onclick = " editTask(`+ i +`)">Edit</li>`

}
}

function addTasks(){
    todoTasks.push(newtodo.value)
    renderTasks()
    newtodo.value = "";

}
function deleteTask(index){
    todoTasks.splice(index,1);
    renderTasks()
}

function editTasks(index){
    const newValue = prompt("Edit your task", todoTasks[index]);
    if (newValue != null){
        todoTasks[index]= newValue
        renderTasks();
    }
}


