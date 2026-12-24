import {
  ListTodo,
  Clock,
  CheckCircle,
  Activity
} from 'lucide-react';

import { useState } from 'react';
import SummaryCard from '../components/SummaryCard';
import TaskCard from '../components/TaskCard';
function MyTasks({
  assignments,
  onDelete,
  onStatusChange,
  onEdit,
  onView
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const totalTasks = assignments.length;

  const pendingTasks = assignments.filter(
    (task) => task.status === 'Pending'
  ).length;

  const inProgressTasks = assignments.filter(
    (task) => task.status === 'In Progress'
  ).length;

  const completedTasks = assignments.filter(
    (task) => task.status === 'Completed'
  ).length;

  const filteredAssignments = assignments.filter((task) => {
    const matchesSearch =
      task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      task.subject.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === 'All' || task.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="page-content">
      <header className="page-header">
        <div>
          <h1>My Tasks</h1>
          <p>Manage and track all your university assignments.</p>
        </div>
      </header>

      <section className="summary-cards">
        <SummaryCard
          title="Total Tasks"
          count={totalTasks}
          icon={<ListTodo />}
        />

        <SummaryCard
          title="Pending"
          count={pendingTasks}
          icon={<Clock />}
        />

        <SummaryCard
          title="In Progress"
          count={inProgressTasks}
          icon={<Activity />}
        />

        <SummaryCard
          title="Completed"
          count={completedTasks}
          icon={<CheckCircle />}
        />
      </section>

      <section className="tasks-page">
        <div className="tasks-page-header">
          <h2>All Assignments</h2>

          <div className="task-filters">
            <input
              type="text"
              placeholder="Search assignments..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />

            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
            >
              <option value="All">All Statuses</option>
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
          </div>
        </div>

        {filteredAssignments.length === 0 ? (
          <div className="empty-state">
            <ListTodo size={40} />
            <h3>No assignments found</h3>
            <p>Try changing your search or status filter.</p>
          </div>
        ) : (
          filteredAssignments.map((assignment) => (
            <TaskCard
              key={assignment._id}
              title={assignment.title}
              subject={assignment.subject}
              dueDate={assignment.dueDate}
              status={assignment.status}
              onDelete={() => onDelete(assignment._id)}
              onStatusChange={(newStatus) =>
                onStatusChange(assignment._id, newStatus)
              }
              onEdit={() => onEdit(assignment)}
              onView={() => onView(assignment)}
            />
          ))
        )}
      </section>
    </div>
  );
}

export default MyTasks;
