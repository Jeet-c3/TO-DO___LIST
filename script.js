
const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");
const addBtn = document.getElementById("add-btn");


const initialTasks = [
    "I will wake up at 8 in the morning",
    "I will practice html for 1 hour",
    "I will give time for 2 hours css",
    "Then I will have breakfast"
];


function createTaskElement(taskText) {
    
    const li = document.createElement("li");

    
    const span = document.createElement("span");
    span.textContent = taskText;
    li.appendChild(span);

    
    const btn = document.createElement("button");
    btn.className = "delete-btn";
    

    const icon = document.createElement("i");
    icon.className = "fa-solid fa-trash-can";
    
    
    btn.appendChild(icon);
    li.appendChild(btn);


    
    btn.addEventListener("click", function() {
        li.remove();
    });

    
    listContainer.appendChild(li);
}


function addTask() {
    if(inputBox.value === '') {
        alert("You must write something!");
    } else {
        createTaskElement(inputBox.value);
        inputBox.value = ""; 
        inputBox.focus();    
    }
}


function loadInitialData() {
    initialTasks.forEach(task => createTaskElement(task));
}


addBtn.addEventListener("click", addTask);


inputBox.addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        addTask();
    }
});


loadInitialData();