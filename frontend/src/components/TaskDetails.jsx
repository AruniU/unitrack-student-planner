
function TaskDetails({ assignment, onClose, onEdit }) {
  function formatDate(date) {
    if (!date) return 'No date';

    return new Date(date).toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  }

  return (
    <div className="task-details-overlay">
      <div className="task-details-modal">
        <h2>Assignment Details</h2>

        <div className="task-details-content">
          <h3>{assignment.title}</h3>

          <p>
            <strong>Subject:</strong> {assignment.subject}
          </p>

          <p>
            <strong>Due Date:</strong> {formatDate(assignment.dueDate)}
          </p>

          <p>
            <strong>Status:</strong> {assignment.status}
          </p>
        </div>

        <div className="task-details-actions">
          <button type="button" onClick={onEdit}>
            Edit Assignment
          </button>

          <button type="button" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default TaskDetails;
