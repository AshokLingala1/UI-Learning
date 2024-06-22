import React from 'react'
import Todo from './Todo'

function TodoContainer({todos}) {
  return (
    <div>
      <div className="todo-container">
        {todos.map((todo)=>{
          return(
            <Todo key={todo} todo={todo}/>
          )
        })}
        
      </div>
    </div>
  )
}

export default TodoContainer