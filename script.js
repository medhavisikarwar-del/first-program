const input = document.querySelector('#todoInput')
const add = document.querySelector('#btn')
const doneList = document.querySelector('#doneList')
const todoList = document.querySelector('#todoList')
let tasks = JSON.parse(localStorage.getItem("tasks")) || []
function saveTasks(){
    localStorage.setItem("tasks",JSON.stringify(tasks))
}
function displayTasks(){
    todoList.innerHTML = ""
    doneList.innerHTML = ""
    tasks.forEach(function(task,index) {
        const li = document.createElement("li")
        const checkbox = document.createElement("input")
        checkbox.type = "checkbox"
        checkbox.checked = task.completed
        const span = document.createElement("span")
        span.textContent = task.text;
        const del = document.createElement("button")
        del.textContent = "Delete"
        checkbox.addEventListener("change",function(){
            tasks[index].completed=checkbox.checked
            saveTasks();
            displayTasks();
        })
        del.addEventListener("click",function(){
            tasks.splice(index,1);
            saveTasks();
            displayTasks();
        })
        li.appendChild(checkbox)
        li.appendChild(span)
        li.appendChild(del)
        if(task.completed){
            doneList.appendChild(li)
        }else{
            todoList.appendChild(li)
        }
    });
}
function addTodo(){
    const task = input.value.trim()
    if(task === ""){
        alert("Please enter a task")
        return
    }
    tasks.push({
        text : task,
        completed:false
    });
    saveTasks();
    displayTasks();
    input.value = "";
}
add.addEventListener("click", addTodo)
input.addEventListener("keydown", function(event){
    if(event.key === "Enter"){
        addTodo()
    }
});
displayTasks()