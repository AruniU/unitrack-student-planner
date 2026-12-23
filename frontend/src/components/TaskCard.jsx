import { Trash2 } from 'lucide-react';

function TaskCard({
  title,
  subject,
  dueDate,
  status,
  onDelete,
  onStatusChange
}) {
  return (
    <div className="task">
      <div>
        <h3>{title}</h3>
        <p>Subject: {subject}</p>
        <p>Due: {dueDate}</p>
        <label>Status: </label>

        <select
            value={status}
            onChange={(event) => onStatusChange(event.target.value)}
        >
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
        </select>
      </div>

      <button type="button" onClick={onDelete}>
        <Trash2 size={18} />
      </button>
    </div>
  );
}

export default TaskCard;