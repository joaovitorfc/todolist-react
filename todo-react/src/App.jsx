// src/App.jsx
import React, { useState, useEffect } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import './App.css'; // Se você quiser adicionar estilos

// CHAVE DE ARMAZENAMENTO: Uma string única para salvar no localStorage
const LOCAL_STORAGE_KEY = 'todo-list-tasks';

function App() {
  // -----------------------------------------------------------
  // 1. ESTADO PRINCIPAL: Lista de tarefas
  // O estado inicial é carregado do localStorage ou é um array vazio.
  const [tasks, setTasks] = useState(() => {
    try {
      const storedTasks = localStorage.getItem(LOCAL_STORAGE_KEY);
      // Se houver dados salvos, retorna eles. Caso contrário, retorna um array vazio.
      return storedTasks ? JSON.parse(storedTasks) : [];
    } catch (e) {
      console.error("Erro ao carregar do localStorage:", e);
      return [];
    }
  });

  // -----------------------------------------------------------
  // 2. EFEITO COLATERAL: Sincronização com localStorage
  // Este useEffect é executado toda vez que a lista 'tasks' muda.
  useEffect(() => {
    // Salva o array de tarefas no localStorage como uma string JSON.
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]); // O array de dependências garante que só roda quando 'tasks' é alterado.

  // -----------------------------------------------------------
  // 3. FUNÇÕES DE MANIPULAÇÃO DE ESTADO (Imutáveis)

  // Adiciona uma nova tarefa à lista
  const addTask = (text) => {
    if (!text.trim()) return;

    const newTask = {
      id: Date.now(), // Gera um ID único simples
      text: text.trim(),
      completed: false,
    };

    // Cria um novo array: [tarefas_antigas, nova_tarefa]
    setTasks(prevTasks => [...prevTasks, newTask]);
  };

  // Alterna o status 'completed' de uma tarefa
  const toggleTask = (id) => {
    setTasks(prevTasks => 
      prevTasks.map(task =>
        // Mapeia: se o ID for igual, altera o status; senão, retorna a tarefa original.
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // Remove uma tarefa da lista
  const deleteTask = (id) => {
    // Filtra: retorna um novo array sem a tarefa que tem o ID correspondente.
    setTasks(prevTasks => prevTasks.filter(task => task.id !== id));
  };
  
  // -----------------------------------------------------------
  // 4. RENDERIZAÇÃO
  
  return (
    <div className="app-container">
      <header>
        <h2> Seja Bem Vindo(a) a sua </h2>
        <h1>Lista de Prioridades</h1>
      </header>
      
      {/* Componente para adicionar: recebe a função addTask */}
      <TaskForm onAddTask={addTask} />
      
      {/* Componente da lista: recebe a lista e as funções de manipulação */}
      <TaskList 
        tasks={tasks} 
        onToggle={toggleTask} 
        onDelete={deleteTask} 
      />
    </div>
  );
}

export default App;