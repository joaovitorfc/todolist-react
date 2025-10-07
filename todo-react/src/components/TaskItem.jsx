
import React from 'react';


function TaskItem({ task, onToggle, onDelete }) {
  return (
    <div style={{ textDecoration: task.completed ? 'line-through' : 'none' }}>
      <input
        type="checkbox"
        checked={task.completed}

        onChange={() => onToggle(task.id)} 
      />
      <span>{task.text}</span>
      <button  class="btnEXC" onClick={() => onDelete(task.id)}>Excluir</button>
    </div>
  );
}

export default TaskItem;