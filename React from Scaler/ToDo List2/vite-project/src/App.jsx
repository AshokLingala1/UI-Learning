import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";

import InputContainer from "./component/InputContainer";
import TodoContainer from "./component/TodoContainer";

function App() {
  const [inputVal, setInputVal] = useState('')

  const [todos,setTodos] = useState([])

  function writeTodo(e){
    setInputVal(e.target.value)
   
  }

  function addTodo(){
      if(inputVal!=''){
        setTodos((prevTodos)=>[...prevTodos,inputVal])
        setInputVal('')
      }
  }

  console.log(todos)

  return (
    <div>
      <h1>Todo List</h1>
      
      <InputContainer inputVal={inputVal} writeTodo={writeTodo} addTodo={addTodo}/>
      <TodoContainer todos={todos}/>
      
    </div>
  );
}

export default App;
