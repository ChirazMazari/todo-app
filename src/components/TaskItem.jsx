function TaskItem({ task, onToggle, onDelete }) {
  return (
    <li className={`task-item ${task.completed ? 'completed' : ''}`}>
      <div className="task-content">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
        />
        <span className="task-text">{task.text}</span>
      </div>

      <button className="delete-btn" onClick={() => onDelete(task.id)}>
        ×
      </button>
    </li>
  );
}

export default TaskItem;