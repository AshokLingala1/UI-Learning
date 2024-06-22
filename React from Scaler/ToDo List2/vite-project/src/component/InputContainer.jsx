import React from 'react'

function InputContainer({writeTodo, inputVal , addTodo}) {



  return (
    <div>
       <div className="todo-input">
        <input type="text" value={inputVal} onChange={writeTodo}/>
        <button onClick={addTodo}>+</button>
      </div>
    </div>
  )
}

export default InputContainer