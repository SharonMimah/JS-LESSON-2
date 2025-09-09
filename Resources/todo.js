const todoInput = document.getElementById("taskInput");
const addBtn = document.getElementById("add-btn");
const todolist = document.getElementById("todo-list");

addBtn.addEventListener("click", ()=>{
    const taskText = todoInput.value.trim();
    console.log(taskText);
if (taskText !==''){
    const newListItem = document.createElement('li');
    newListItem.textContent = taskText;
    todoList.appendchild(newListItem);
    todoInput.value = '';
}
})