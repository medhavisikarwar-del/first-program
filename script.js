const input = document.querySelector('#todoInput')
const add = document.querySelector('#btn')
const doneList = document.querySelector('#doneList')
const todoList = document.querySelector('#todoList')
function addTodo(){
    const task = input.value.trim()
    if(task === ""){
        alert("Please enter a task")
        return
    }
    const li = document.createElement("li")
    const checkbox = document.createElement("input")
    checkbox.type = "checkbox"
    const span = document.createElement("span")
    span.textContent=task
    li.appendChild(checkbox)
    li.appendChild(span)
    checkbox.addEventListener("change", function(){
        if(checkbox.checked){
            doneList.appendChild(li)
        }
        else{
            todoList.appendChild(li)
        }
    })
    input.value=""
    todoList.appendChild(li)
}
add.addEventListener("click", addTodo)
input.addEventListener("keydown", function(event){
    if(event.key === "Enter"){
        addTodo()
    }
});