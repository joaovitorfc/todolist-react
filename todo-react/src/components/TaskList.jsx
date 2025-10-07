
import React from 'react';
import TaskItem from './TaskItem';


function TaskList({ tasks, onToggle, onDelete }) {
  return (
    <div>
      {tasks.length === 0 ? (
        <p>Nenhuma tarefa pendente. Que bom!</p>
      ) : (
    
        tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onToggle={onToggle}
            onDelete={onDelete}
          />
        ))
      )}
    </div>
  );
}

export default TaskList;