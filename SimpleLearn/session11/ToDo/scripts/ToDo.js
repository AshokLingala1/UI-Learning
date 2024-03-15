const todoList=[{
  name:'Watch WWE',
  dueDate:'2024-12-06'
},{
  name:'Play Movie',
  dueDate:'2024-12-07'
}];

rendorTodoList();

function rendorTodoList() {
  let todoListHTML='';

  for(let i=0; i<todoList.length; i++){
    const todoObject=todoList[i];
    
    const{ name,dueDate }=todoObject;

    const html=`
      <div>${name}</div>
      <div>${dueDate}</div>
      <button onclick= "
        todoList.splice(${i},1);
        rendorTodoList();
      " class="delete-todo-button">Delete</button>
    `;
      todoListHTML += html;
 
  }
  document.querySelector('.js-todo-list').innerHTML=todoListHTML;
}

  //document.querySelector('.js-todo-list').innerHTML=todoListHTML;

  function addTodo(){
    const inputElement = document.querySelector('.js-name-input');
    const name = inputElement.value;

    const dateInputElement = document.querySelector('.js-due-date-input');
    const dueDate = dateInputElement.value;
    
    todoList.push({
      name,
      dueDate
    });

    inputElement.value='';
    rendorTodoList();
  }
