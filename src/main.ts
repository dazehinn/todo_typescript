
import './style.css';
const todoForm = document.querySelector<HTMLFormElement>('#todo-form');
const todoInput = document.querySelector<HTMLInputElement>('#todo-input');
const todoList = document.querySelector<HTMLUListElement>('#todo-list');

type Task = {
  id: number,
  title: string,
  completed: boolean,
  createdAt:  Date
}

let allTasks : Task[] = loadTasks();


function loadTasks(){
  const jsontask = localStorage.getItem('Todo');
  if(jsontask == null) return [];
  return JSON.parse(jsontask);
}

function diplayTasks(): void {
  todoList!.innerHTML = "";

  allTasks.forEach((task) => {
    const label = document.createElement('label');
    const item = document.createElement('li');

    const span = document.createElement("span");
    span.textContent = task.title;

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = task.completed;
    checkbox.addEventListener('change', () =>{
    task.completed = checkbox.checked

    });

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "X";
    deleteBtn.addEventListener("click", () => deleteTodo(task.id));

    label.append(checkbox, task.title,deleteBtn)
    item.append(label);
    todoList?.append(item);
  });
}
 

function addListItem (task: Task) {
  const label = document.createElement('label');
  const item = document.createElement('li');

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.checked = task.completed;

  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = 'X';

  checkbox.addEventListener('change', () =>{
  task.completed = checkbox.checked
  localStorage.setItem('Todo', JSON.stringify(allTasks));
  })

  deleteBtn.addEventListener("click", () => deleteTodo(task.id));


 
    label.append(checkbox, task.title,deleteBtn)
    item.append(label);
    todoList?.append(item);
    allTasks.push(task);
    localStorage.setItem('Todo', JSON.stringify(allTasks));
    

}

function deleteTodo(id: number): void {
  allTasks = allTasks.filter((task) => task.id !== id);
  diplayTasks();
  localStorage.setItem('Todo', JSON.stringify(allTasks));
}

todoForm?.addEventListener('submit', (e)=>{
  e.preventDefault();
  
  const newTask = {
   id: Math.random(),
    title: todoInput!.value,
    completed: false,
    createdAt:  new Date()
  }

  if(todoInput?.value == '' || todoInput?.value == null) return
  addListItem(newTask);
  todoInput.value = '';
} );

diplayTasks();