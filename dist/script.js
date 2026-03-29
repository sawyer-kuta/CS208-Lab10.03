document.addEventListener("DOMContentLoaded", domLoaded);

function domLoaded() {
    const addButton = document.getElementById("addBtn");
    const input = document.getElementById("taskBox");

    addButton.addEventListener("click", addBtnClick);

    input.addEventListener("keyup", function(event) {
        if (event.key === "Enter") {
            addBtnClick();
        }
    });

}

function addBtnClick() {
    const input = document.getElementById("taskBox");
    const task = input.value;

    if (task.trim() !== "") {
        addTask(task);

        input.value = ""; // clear text
        input.focus();
    }
}

function addTask(task) {
    const li = document.createElement("li");
    li.innerHTML = `<span class="task-text">${task}</span><button class="done-btn">&#10006;</button>`;
    
    const ol = document.querySelector("#taskList");
    ol.appendChild(li);

    const buttons = document.querySelectorAll(".done-btn");
    const lastButton = buttons[buttons.length - 1];
    lastButton.addEventListener("click", removeTask);
}

function removeTask(event) {
    const li = event.target.parentNode;

    const ol = li.parentNode;
    ol.removeChild(li);
}
