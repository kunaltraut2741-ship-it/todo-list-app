let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function save(){
localStorage.setItem("tasks", JSON.stringify(tasks));
show();
}

function addTask(){
let input = document.getElementById("taskInput");
if(input.value.trim() === "") return;
tasks.push({text:input.value, done:false});
input.value = "";
save();
}

function toggleTask(i){
tasks[i].done = !tasks[i].done;
save();
}

function deleteTask(i){
tasks.splice(i,1);
save();
}

function show(){
let list = document.getElementById("taskList");
list.innerHTML = "";
tasks.forEach((task,i)=>{
list.innerHTML += `<li>
<span class="${task.done ? 'done' : ''}">${task.text}</span>
<span>
<button class="small" onclick="toggleTask(${i})">Done</button>
<button class="small" onclick="deleteTask(${i})">Delete</button>
</span>
</li>`;
});
}
show();