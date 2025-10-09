function toggleTask() {
      var x = document.getElementById("myDIV");
  if (x.style.display === "none") {
    x.style.display = "block";
  } else {
    x.style.display = "none";
  }
}

count = 1

function addTask() {
    // const taskInput = document.getElementById("new-task");
    // const taskText = taskInput.value.trim(); // removes whitespace

    // if (taskText === "") {
    //     alert("You must write something!");
    //     return;
    // }

    // const li = document.createElement("li");
    // count += 1;
    // li.id = "div" + count;
    // li.className = "task-style";

    // // Add task text
    // li.textContent = taskText;

    // // Add buttons
    // li.innerHTML += ' <button class="addable-style" onclick="togglePartition(this)">...</button>';
    // li.innerHTML += ' <button class="partition" onclick="sendToTodo(this.parentNode)">To Do</button>';
    // li.innerHTML += ' <button class="partition" onclick="sendToInP(this.parentNode)">In Progress</button>';
    // li.innerHTML += ' <button class="partition" onclick="sendToDone(this.parentNode)">Done</button>';

    // document.getElementById("tasks").appendChild(li);

    // // Clear input
    // taskInput.value = "";
    // document.getElementById("myDIV").style.display = "block";

        const taskInput = document.getElementById("new-task");
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("You must write something!");
        return;
    }

    const li = document.createElement("li");
    li.className = "task-style";
    li.id = "div" + (++count);
    li.setAttribute("draggable", "true");

    li.addEventListener("dragstart", function (e) {
        e.dataTransfer.setData("text/plain", li.id);
    });

    // Add task text span
    const textSpan = document.createElement("span");
    textSpan.className = "task-text";
    textSpan.textContent = taskText;
    li.appendChild(textSpan);

    // Toggle button (…)
    const toggleBtn = document.createElement("button");
    toggleBtn.className = "addable-style";
    toggleBtn.textContent = "...";
    toggleBtn.onclick = function () {
        togglePartition(li); // pass the whole task container
    };
    li.appendChild(toggleBtn);

    // Partition buttons
    const todoBtn = document.createElement("button");
    todoBtn.className = "partition";
    todoBtn.textContent = "To Do";
    todoBtn.onclick = function () {
        sendToTodo(li);
    };

    const inPBtn = document.createElement("button");
    inPBtn.className = "partition";
    inPBtn.textContent = "In Progress";
    inPBtn.onclick = function () {
        sendToInP(li);
    };

    const doneBtn = document.createElement("button");
    doneBtn.className = "partition";
    doneBtn.textContent = "Done";
    doneBtn.onclick = function () {
        sendToDone(li);
    };

    // Append partition buttons
    li.appendChild(todoBtn);
    li.appendChild(inPBtn);
    li.appendChild(doneBtn);

    // Delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.className = "partition";
    deleteBtn.innerHTML = '<i>Delete</i>'; // Font Awesome icon
    deleteBtn.onclick = function () {
        deleteTask(li);
    };
    li.appendChild(deleteBtn);

    // Append task to list
    document.getElementById("tasks").appendChild(li);
    taskInput.value = "";
    document.getElementById("myDIV").style.display = "block";
}

document.getElementById("new-task").addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        addTask();
    }
});

function togglePartition(taskElement) {
    // task = button.parentNode;
    // var partitions = document.querySelectorAll(".partition");
    // // partitions.forEach(function(par) {
    // //     if (par.style.display === "none") {
    // //         par.style.display = "block";
    // //     } else {
    // //         par.style.display = "none";
    // //     }
    // // })
    //     partitions.forEach(btn => {
    //     btn.style.display = (btn.style.display === "block") ? "none" : "block";
    // });

        const partitionButtons = taskElement.querySelectorAll(".partition");
    partitionButtons.forEach(btn => {
        btn.style.display = (btn.style.display === "block") ? "none" : "block";
    });
}

function sendToTodo(task) {
    var td = document.querySelector(".todo");
    // var contentChoice = document.getElementById("div" + count);
    td.appendChild(task);

        // Hide partition buttons
    const buttons = task.querySelectorAll(".partition");
    buttons.forEach(btn => btn.style.display = "none");
}

function sendToInP(task) {
    var ip = document.querySelector(".inprogress");
    // var contentChoice = document.getElementById("div" + count);
    ip.appendChild(task);

        // Hide partition buttons
    const buttons = task.querySelectorAll(".partition");
    buttons.forEach(btn => btn.style.display = "none");
}

function sendToDone(task) {
    var dn = document.querySelector(".done");
    // var contentChoice = document.getElementById("div" + count);
    dn.appendChild(task);

        // Hide partition buttons
    const buttons = task.querySelectorAll(".partition");
    buttons.forEach(btn => btn.style.display = "none");
}

function deleteTask(taskElement) {
    taskElement.remove();
}

function enableDropZones() {
    const dropZones = document.querySelectorAll(".todo, .inprogress, .done");

    dropZones.forEach(zone => {
        // Allow drop
        zone.addEventListener("dragover", function (e) {
            e.preventDefault(); // Needed to allow drop
        });

        // Handle drop
        zone.addEventListener("drop", function (e) {
            e.preventDefault();
            const taskId = e.dataTransfer.getData("text/plain");
            const task = document.getElementById(taskId);
            zone.appendChild(task);

            // Optional: Hide partition buttons after drop
            const partitions = task.querySelectorAll(".partition");
            partitions.forEach(btn => btn.style.display = "none");
        });
    });
}

enableDropZones();