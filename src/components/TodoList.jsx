import TodoItem from "./TodoItem.jsx";

const TodoList = ({ tasks, onDelete, onCompleted }) => {
  return (
    <div>
      <ul className="todo-list">
        {tasks.map((task) => (
          <TodoItem 
            key={task.id} 
            task={task} 
            onDelete={onDelete} 
            onCompleted={onCompleted}
          />
        ))}
      </ul>
    </div>
  );
};

export default TodoList;