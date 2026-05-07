const todoForm = document.getElementById("todo-form");
const taskInput = document.getElementById("task-input");
const todoList = document.getElementById("todo-list");

function addTask(event) {
    event.preventDefault();

    const taskValue = taskInput.value.trim();

    if (taskValue !== "") {

        const li = document.createElement("li");
        li.classList.add("todo-item");

        const span = document.createElement("span");
        span.textContent = taskValue;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Deletar";
        deleteButton.classList.add("delete-btn");

        li.addEventListener("click", function () {
            li.classList.toggle("completed");
        });

        deleteButton.addEventListener("click", function (event) {

            event.stopPropagation();

            todoList.removeChild(li);
        });

        li.appendChild(span);
        li.appendChild(deleteButton);

        todoList.appendChild(li);

        taskInput.value = "";
    }
}
todoForm.addEventListener("submit", addTask);