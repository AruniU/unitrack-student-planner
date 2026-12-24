import { Trash2, Pencil, Eye } from 'lucide-react';
function formatDate(date) {
  if (!date) return 'No date';

  const parsedDate = new Date(date);

  if (isNaN(parsedDate.getTime())) {
    return date;
  }

  return parsedDate.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
}

function TaskCard({
  title,
  subject,
  dueDate,
  status,
  onDelete,
  onStatusChange,
  onEdit,
  onView
}) {
  return (
    <div className="task">
      <div>
        <h3>{title}</h3>
        <p>Subject: {subject}</p>
        <p>Due: {formatDate(dueDate)}</p>
        <span className={`status-badge ${status.toLowerCase().replace(' ', '-')}`}>
        {status}
        </span>
        <select
            value={status}
            onChange={(event) => onStatusChange(event.target.value)}
        >
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
        </select>
      </div>

      <div className="task-actions">
        <button type="button" onClick={onView}>
          <Eye size={18} />
        </button>

        <button type="button" onClick={onEdit}>
          <Pencil size={18} />
        </button>

        <button type="button" onClick={onDelete}>
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  );
}

export default TaskCard;