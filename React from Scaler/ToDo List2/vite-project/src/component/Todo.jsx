import React from "react";

function Todo({ todo, toggleComplete, deleteTodo }) {
  return (
    <div className="todo">
      <p style={{ textDecoration: todo.completed ? "line-through" : "none" }}>
        {todo.title}
      </p>
      <div className="actions">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => toggleComplete(todo)}
        />
        <button onClick={() => deleteTodo(todo.id)}>Delete</button>
      </div>
    </div>
  );
}

export default Todo;
