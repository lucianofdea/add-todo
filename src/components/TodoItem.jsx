const TodoItem = ({ task, onDelete, onCompleted }) => {
  return (
    <li className={`todo-item ${task.completed ? 'completed' : ''}`}>
      <span className={`todo-text ${task.completed ? 'completed' : ''}`}>
        {task.text}
      </span>
      <div>
        <button 
          className={`btn btn-complete ${task.completed ? 'completed' : ''}`}
          onClick={() => onCompleted(task.id)}
        >
          {task.completed ? "Desmarcar" : "Completar"}
        </button>
        <button 
          className="btn btn-delete"
          onClick={() => onDelete(task.id)}
        >
          Eliminar
        </button>
      </div>
    </li>
  );
};

export default TodoItem;