import "./App.css";
import AddTodo from "./components/AddTodo";
import TodoList from "./components/TodoList";
import { dataTasks } from "./data/dataTasks";
import { useState } from "react";

function App() {

  const [tasks, setTasks] = useState(dataTasks);

  // Función para eliminar una tarea
     const deleteTask = (id) => {
     setTasks(tasks.filter(task => task.id !== id));  
  };

  // Función para completar una tarea
  const toogleCompleTeTask = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  // Función para agregar una nueva tarea
  const addTask = (newTask) => {
    setTasks([...tasks, { id: Date.now(), text: newTask, completed: false }]);
  };



  return (

    <>
      <div className="container">
        <div className="todo-container">
          <h2 className="todo-header">TO-DO LIST</h2>

          <div className="todo-list">
            <TodoList 
            tasks={tasks}
            onDelete={deleteTask}
            onCompleted={toogleCompleTeTask}
            
            />
          </div>
          <AddTodo 
          addTask={addTask} />
        </div>
      </div>
    </>
  );
}

export default App;
