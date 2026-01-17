import { useState } from 'react';

function TaskForm({ onAddTask }) {
  const [input, setInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onAddTask(input);
    setInput('');
  };

  return (
    <form onSubmit={handleSubmit} className="task-form">
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Que dois-je faire aujourd'hui ?"
        autoFocus
      />
      <button type="submit" disabled={!input.trim()}>
        Ajouter
      </button>
    </form>
  );
}

export default TaskForm;