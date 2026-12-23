import { Trash2 } from 'lucide-react';

function TaskCard({ title, subject, dueDate, onDelete }) {
  return (
    <div className="task">
      <div>
        <h3>{title}</h3>
        <p>Subject: {subject}</p>
        <p>Due: {dueDate}</p>
      </div>

      <button type="button" onClick={onDelete}>
        <Trash2 size={18} />
      </button>
    </div>
  );
}

export default TaskCard;