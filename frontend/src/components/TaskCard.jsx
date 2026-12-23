
function TaskCard({ title, subject, dueDate }) {
  return (
    <div className="task">
      <h3>{title}</h3>
      <p>Subject: {subject}</p>
      <p>Due: {dueDate}</p>
    </div>
  );
}

export default TaskCard;
