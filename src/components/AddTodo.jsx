import React, { useState } from 'react'

const AddTodo = ({ addTask }) => {
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim() !== '') {
      addTask(inputValue.trim());
      setInputValue('');
    }
  };

  const handleInputChange = (e) => {
    setInputValue(e.target.value);
  };

  return (
    <div className="add-todo-container">
        <form className="add-todo-form" onSubmit={handleSubmit}>
            <input 
                type="text" 
                placeholder="Añadir nueva tarea" 
                className="todo-input"
                value={inputValue}
                onChange={handleInputChange}
            />
            <button 
                type="submit" 
                className="btn btn-add"
            >
                Añadir
            </button>
        </form>
    </div>
  )
}

export default AddTodo;