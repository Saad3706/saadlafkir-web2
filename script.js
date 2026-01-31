function addTask() {
    let input = document.getElementById("taskInput");
    let taskText = input.value;

    if (taskText === "") {
        alert("Veuillez entrer une tâche");
        return;
    }

    let li = document.createElement("li");
    li.textContent = taskText;

    li.onclick = function () {
        li.remove();
    };

    document.getElementById("taskList").appendChild(li);
    input.value = "";
}
