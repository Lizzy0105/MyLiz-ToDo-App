import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Header from './components/Header';
import TaskList from './components/TaskList';
import AddTask from './components/AddTask';
import FilterBar from './components/FilterBar';

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('myliz-tasks');
    return saved ? JSON.parse(saved) : [];
  });
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    localStorage.setItem('myliz-tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (text) => {
    const newTask = {
      id: Date.now().toString(),
      text,
      completed: false,
      createdAt: Date.now()
    };
    setTasks([newTask, ...tasks]);
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const editTask = (id, newText) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, text: newText } : task
    ));
  };

  return (
    <Layout>
      <Header />
      <FilterBar currentFilter={filter} onFilterChange={setFilter} />
      <TaskList
        tasks={tasks}
        filter={filter}
        onToggle={toggleTask}
        onDelete={deleteTask}
        onEdit={editTask}
      />
      <AddTask onAdd={addTask} />
    </Layout>
  );
}

export default App;
