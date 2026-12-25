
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
      <div className="task-info">
        <h3>{title}</h3>
        <p>Subject: {subject}</p>
        <p>Due: {formatDate(dueDate)}</p>

        <div className="task-status">
          <select
            className={`status-dropdown ${status.toLowerCase().replace(' ', '-')}`}
            value={status}
            onChange={(event) => onStatusChange(event.target.value)}
          >
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>
        </div>
      </div>

      <div className="task-actions">
        <button
          type="button"
          onClick={onView}
          aria-label={`View ${title}`}
          title="View details"
        >
          <Eye size={18} />
        </button>

        <button
          type="button"
          onClick={onEdit}
          aria-label={`Edit ${title}`}
          title="Edit"
        >
          <Pencil size={18} />
        </button>

        <button
          type="button"
          onClick={onDelete}
          aria-label={`Delete ${title}`}
          title="Delete"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  );
}

export default TaskCard;
