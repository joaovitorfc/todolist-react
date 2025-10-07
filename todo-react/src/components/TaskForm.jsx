
import React, { useState } from 'react';
import styles from './TaskForm.module.css'; 

function TaskForm({ onAddTask }) {
  const [input, setInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    onAddTask(input.trim());
    setInput('');
  };

  return (
    <form onSubmit={handleSubmit} className={styles.taskForm}> {}
      <input
        type="text"
        placeholder="Adicione uma tarefa"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
    <button type="submit" class="btnADD">+</button>
    </form>
  );
}

export default TaskForm;