const todoInput = document.querySelector(".todo-input");
const todoBtn = document.querySelector(".todo-btn");
const todoList = document.querySelector(".todo-list");


todoBtn.addEventListener("click", function() {
    addTask();
})

function addTask() {
    if(todoInput.value.trim() === ""){
        alert("Нужно ввести текст");
    } else{
        let li = document.createElement("li");
        li.innerHTML = todoInput.value;
        todoList.appendChild(li);
        let span = document.createElement("span");
        span.innerHTML = "\u00d7";
        li.appendChild(span);
    }

    todoInput.value = "";
    saveData();
}

todoList.addEventListener("click", function(e) {

    if(e.target.tagName === "LI"){
        e.target.classList.toggle("checked")
        saveData();
    } else if(e.target.tagName === "SPAN"){
        e.target.parentElement.remove();
        saveData();
    }

})


function saveData() {
localStorage.setItem("data", todoList.innerHTML)
}

function showData() {
todoList.innerHTML = localStorage.getItem("data")
}


showData()