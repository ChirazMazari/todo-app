import { useState, useEffect } from 'react';
import TaskForm from './components/TaskForm';
import Filters from './components/Filters';
import TaskList from './components/TaskList';

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('tasks');
    return saved ? JSON.parse(saved) : [];
  });

  const [filter, setFilter] = useState('toutes'); // 'toutes' | 'encours' | 'terminees'

  // Sauvegarde automatique dans localStorage
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (text) => {
    if (!text.trim()) return;
    const newTask = {
      id: Date.now(),           // identifiant unique simple
      text,
      completed: false,
      createdAt: Date.now(),
    };
    setTasks((prev) => [newTask, ...prev]); // nouvelle tâche en haut
  };

  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  // Filtrage des tâches selon le filtre actif
  const filteredTasks = tasks.filter((task) => {
    if (filter === 'encours') return !task.completed;
    if (filter === 'terminees') return task.completed;
    return true; // 'toutes'
  });

  const remainingCount = tasks.filter((t) => !t.completed).length;

  return (
    <div className="app">
      <header>
        <h1>Ma To-Do List</h1>
      </header>

      <main>
        <TaskForm onAddTask={addTask} />

        {tasks.length > 0 && (
          <>
            <Filters
              currentFilter={filter}
              onFilterChange={setFilter}
              remainingCount={remainingCount}
            />

            <TaskList
              tasks={filteredTasks}
              onToggle={toggleTask}
              onDelete={deleteTask}
            />
          </>
        )}

        {tasks.length === 0 && (
          <p className="empty-message">Aucune tâche pour le moment…</p>
        )}
      </main>
    </div>
  );
}

export default App;