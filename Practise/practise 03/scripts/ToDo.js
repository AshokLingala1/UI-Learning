const toDoList = [{
  name:'Drink Coffee',
  dueDate:'2024-09-03',
},{
  name:'Eat Breakfast',
  dueDate:'2024-10-03',
 }];

rendorToDoList();
function rendorToDoList() {
    let todoListHTML='';
      for(let i=0;i<toDoList.length; i++){
        const todoObject=toDoList[i];
        const { name,dueDate}=todoObject;

      const html=`
      <div class="nameOfTodo">${name}</div>
      <div class="dateOfTodo">${dueDate}</div>
      <button onclick="toDoList.splice(${i},1);
      rendorToDoList();
      " class="delete-button">Delete</button>`;
      todoListHTML+=html;
      }
  document.querySelector('.js-todo-list-grid').innerHTML=todoListHTML;
}

function addToDo(){
  const inputElement = document.querySelector('.js-name-input');
  const name = inputElement.value;
  
  const dateInput=document.querySelector('.js-due-date-input');
  const dueDate=dateInput.value;

  
  toDoList.push({
    name,
    dueDate
    });

    inputElement.value='';
    
    rendorToDoList();
}