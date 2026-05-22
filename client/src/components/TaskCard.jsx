import { useState } from 'react';

const PRIORITY_CLASS = {
  Low: 'badge-low',
  Medium: 'badge-medium',
  High: 'badge-high',
};

const TaskCard = ({ task, onUpdate, onDelete }) => {
  const [toggling, setToggling] = useState(false);

  const toggleStatus = async () => {
    setToggling(true);
    try {
      await onUpdate(task._id, {
        status: task.status === 'Pending' ? 'Completed' : 'Pending',
      });
    } finally {
      setToggling(false);
    }
  };

  const formatDate = (d) =>
    d
      ? new Date(d).toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
        })
      : null;

  const isOverdue =
    task.dueDate &&
    task.status === 'Pending' &&
    new Date(task.dueDate) < new Date();

  return (
    <div className={`task-card ${task.status === 'Completed' ? 'is-done' : ''}`}>
      <div className="task-card-top">
        <span className={`priority-badge ${PRIORITY_CLASS[task.priority]}`}>
          {task.priority}
        </span>
        <div className="task-card-actions">
          <button
            className={`check-btn ${task.status === 'Completed' ? 'checked' : ''}`}
            onClick={toggleStatus}
            disabled={toggling}
            title={task.status === 'Completed' ? 'Mark pending' : 'Mark complete'}
          >
            {task.status === 'Completed' ? '✓' : '○'}
          </button>
          <button
            className="delete-btn"
            onClick={() => onDelete(task._id)}
            title="Delete task"
          >
            ✕
          </button>
        </div>
      </div>

      <h3 className="task-title">{task.title}</h3>

      {task.description && (
        <p className="task-desc">{task.description}</p>
      )}

      <div className="task-card-footer">
        {task.dueDate && (
          <span className={`due-date ${isOverdue ? 'overdue' : ''}`}>
            📅 {isOverdue ? 'Overdue · ' : ''}{formatDate(task.dueDate)}
          </span>
        )}
        <span className={`status-chip ${task.status === 'Completed' ? 'chip-done' : 'chip-pending'}`}>
          {task.status}
        </span>
      </div>
    </div>
  );
};

export default TaskCard;
