const todoList=[];

function handleToDo(event){
  if(event.key=='Enter'){
    addTodo();
  }
}

function addTodo(){
  const inputElement=document.querySelector('.js-input');
  const name=inputElement.value;

  todoList.push(name);
  console.log(todoList);

  inputElement.value='';
  document.querySelector('.js-div').innerHTML=todoList;
}