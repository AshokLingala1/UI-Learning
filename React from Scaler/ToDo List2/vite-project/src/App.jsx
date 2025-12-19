import { useState, useEffect } from "react";
import InputContainer from "./component/InputContainer";
import TodoContainer from "./component/TodoContainer";
import axios from "axios";

function App() {
  const [inputVal, setInputVal] = useState("");
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      const response = await axios.get("http://localhost:8080/api/todos");
      setTodos(response.data);
    } catch (err) {
      console.error("Error fetching todos", err);
    }
  };

  const writeTodo = (e) => {
    setInputVal(e.target.value);
  };

  const addTodo = async () => {
    if (inputVal.trim() === "") return;
    try {
      await axios.post("http://localhost:8080/api/todos", {
        title: inputVal,
        completed: false,
      });
      setInputVal("");
      fetchTodos();
    } catch (err) {
      console.error("Error adding todo", err);
    }
  };

  const toggleComplete = async (todo) => {
    try {
      await axios.put(`http://localhost:8080/api/todos/${todo.id}`, {
        ...todo,
        completed: !todo.completed,
      });
      fetchTodos();
    } catch (err) {
      console.error("Error toggling todo", err);
    }
  };

  const deleteTodo = async (id) => {
    try {
      await axios.delete(`http://localhost:8080/api/todos/${id}`);
      fetchTodos();
    } catch (err) {
      console.error("Error deleting todo", err);
    }
  };

  return (
    <div>
      <h1>Todo List</h1>
      <InputContainer
        inputVal={inputVal}
        writeTodo={writeTodo}
        addTodo={addTodo}
      />
      <TodoContainer
        todos={todos}
        toggleComplete={toggleComplete}
        deleteTodo={deleteTodo}
      />
    </div>
  );
}

export default App;