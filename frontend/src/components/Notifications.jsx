import { Bell, AlertTriangle, Clock } from 'lucide-react';

function Notifications({ assignments }) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const notifications = assignments
    .filter((assignment) => assignment.status !== 'Completed')
    .map((assignment) => {
      const dueDate = new Date(assignment.dueDate);
      dueDate.setHours(0, 0, 0, 0);

      const daysRemaining = Math.ceil(
        (dueDate - today) / (1000 * 60 * 60 * 24)
      );

      return { ...assignment, daysRemaining };
    })
    .filter((assignment) =>
      assignment.daysRemaining <= 3
    );

  return (
    <section className="notifications">
      <h2>
        <Bell size={20} />
        Notifications ({notifications.length})
      </h2>

      {notifications.length === 0 ? (
        <p>No upcoming reminders. You're all caught up!</p>
      ) : (
        notifications.map((assignment) => (
          <div
            className={`notification-item ${
                assignment.daysRemaining < 0 ? 'overdue' : 'upcoming'
            }`}
            key={assignment._id}
            >
            {assignment.daysRemaining < 0 ? (
              <AlertTriangle size={20} />
            ) : (
              <Clock size={20} />
            )}

            <div>
              <strong>{assignment.title}</strong>

              <p>
                {assignment.daysRemaining < 0
                  ? `${Math.abs(assignment.daysRemaining)} days overdue`
                  : assignment.daysRemaining === 0
                  ? 'Due today!'
                  : `Due in ${assignment.daysRemaining} days`}
              </p>
            </div>
          </div>
        ))
      )}
    </section>
  );
}

export default Notifications;
