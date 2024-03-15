const todoList=[];

function handleAddTodo(event){
  if(event.key=='Enter'){
    addTodo();
  }
}

function addTodo(){

  const inputElement=document.querySelector('.js-name-input');
  const name=inputElement.value;
  const html=`<div>${name}</div>`
  todoList+=html;
  inputElement.value='';
}