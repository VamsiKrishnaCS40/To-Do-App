import { useState } from "react";
import TodoItem from "./TodoItem";
import "./Todo.css";

function TodoApp() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (task !== "") {
      setTasks([...tasks, { text: task, completed: false }]);
      setTask("");
    }
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  const toggleTask = (index) => {
    setTasks(tasks.map((t, i) => 
      i === index ? { ...t, completed: !t.completed } : t
    ));
  };

  const editTask = (index, newText) => {
    setTasks(tasks.map((t, i) => 
      i === index ? { ...t, text: newText } : t
    ));
  };

  return (
    <div className="todo">
      <h2>To-Do App</h2>
      <input
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter task"
      />
      <button onClick={addTask}>Add</button>

      {tasks.map((task, index) => (
        <TodoItem 
          key={index} 
          task={task} 
          deleteTask={() => deleteTask(index)} 
          toggleTask={() => toggleTask(index)} 
          editTask={(newText) => editTask(index, newText)}
        />
      ))}
    </div>
  );
}

export default TodoApp;
