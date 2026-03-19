const body = document.querySelector("body");

document.addEventListener("DOMContentLoaded", loadingPage);

function loadingPage() {
    let div = document.createElement("div");
    div.classList.add("container");

    let innerDiv = document.createElement("div");
    innerDiv.classList.add("innerContainer");
    innerDiv.innerHTML = `<input type="text" class="input" placeholder="enter text">`;

    let btn = document.createElement("button");
    btn.classList.add("add-btn");
    btn.innerHTML = `<i class="fa-solid fa-plus"></i>`;

    innerDiv.appendChild(btn);
    div.appendChild(innerDiv);
    body.appendChild(div);

    btn.addEventListener("click", addtask);
}
document.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        addtask();
    }
})

function addtask() {
    let input = document.querySelector(".input");
    if (input.value.trim() === "") {
        alert("please enter a task to add !");
        return;
    }
    if (input.value.trim() !== "") {
        let taskcontainer = document.createElement("div");
        taskcontainer.classList.add("taskcontainer");

        let p = document.createElement("p");
        p.textContent = input.value.trim();
        p.classList.add("task");
        taskcontainer.appendChild(p);

        let checkbox = document.createElement("button");
        checkbox.classList.add("checkbox");
        checkbox.innerHTML = `<i class="fa-solid fa-check"></i>`;
        taskcontainer.appendChild(checkbox);

        checkbox.addEventListener("click", () => {
            p.style.fontStyle = "italic";
            p.style.textDecoration = "line-through";
            p.style.color = "grey"
        })

        let deletebtn = document.createElement("button");
        deletebtn.classList.add("delete-btn");
        deletebtn.innerHTML = `<i class="fa-solid fa-trash-can"></i>`;
        taskcontainer.appendChild(deletebtn);

        deletebtn.addEventListener("click", () => {
            taskcontainer.remove();
        });

        body.appendChild(taskcontainer);
    }
    input.value = "";
}