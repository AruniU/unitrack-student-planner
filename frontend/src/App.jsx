import './App.css';
import Sidebar from './components/Sidebar';
import {
  CheckCircle,
  Clock,
  ListTodo,
  Menu
} from 'lucide-react';
import SummaryCard from './components/SummaryCard';
import TaskCard from './components/TaskCard';
import { useState, useEffect } from 'react';
import axios from 'axios';
import AddTaskForm from './components/AddTaskForm';
import MyTasks from './pages/MyTasks';
import Settings from './pages/Settings';
import Subjects from './pages/Subjects';
import Notifications from './components/Notifications';
import EditTaskForm from './components/EditTaskForm';
import TaskDetails from './components/TaskDetails';

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activePage, setActivePage] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('darkMode') === 'true';
  });
  const [statusFilter, setStatusFilter] = useState('All');
  const [notificationsEnabled, setNotificationsEnabled] = useState(() => {
    return localStorage.getItem('notificationsEnabled') !== 'false';
  });
  const [assignments, setAssignments] = useState([]);
  const [editingAssignment, setEditingAssignment] = useState(null);
  const [viewingAssignment, setViewingAssignment] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  // Load all assignments from the backend.
  function fetchAssignments() {
    axios.get('http://localhost:5000/api/assignments')
      .then((response) => {
        setAssignments(response.data);
      })
      .catch((error) => {
        console.error('Error fetching assignments:', error);
        setLoadError(
          'Could not load your assignments. Please check that the server is running.'
        );
      })
      .finally(() => {
        setIsLoading(false);
      });
  }

  // Used by the "Try again" button after a failed load.
  function retryLoadAssignments() {
    setIsLoading(true);
    setLoadError('');
    fetchAssignments();
  }

  // Load assignments once when the app first opens.
  useEffect(() => {
    fetchAssignments();
  }, []);
    useEffect(() => {
      localStorage.setItem('darkMode', darkMode);
    }, [darkMode]);

    useEffect(() => {
      localStorage.setItem('notificationsEnabled', notificationsEnabled);
    }, [notificationsEnabled]);

  const totalTasks = assignments.length;

  const pendingTasks = assignments.filter(
    (assignment) => assignment.status === "Pending"
  ).length;

  const completedTasks = assignments.filter(
    (assignment) => assignment.status === "Completed"
  ).length;

  const completionPercentage = totalTasks === 0
    ? 0
    : Math.round((completedTasks / totalTasks) * 100);

  const inProgressTasks = assignments.filter(
    (assignment) => assignment.status === "In Progress"
  ).length;

  // Dashboard list: search and filter ALL assignments first,
  // then show the 5 most recently created matches.
  const recentAssignments = assignments
    .filter((assignment) => {
      const matchesSearch =
        assignment.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        assignment.subject.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesStatus =
        statusFilter === 'All' || assignment.status === statusFilter;

      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

  // Change page and close the edit form if it is open.
  function handleNavigate(page) {
    setActivePage(page);
    setEditingAssignment(null);
  }

  async function handleAddTask(newTask) {
    try {
        const response = await axios.post(
            'http://localhost:5000/api/assignments',
            {
                title: newTask.title,
                subject: newTask.subject,
                dueDate: newTask.dueDate,
                status: 'Pending'
            }
        );

        setAssignments((current) => [...current, response.data]);

    } catch (error) {
        console.error('Error adding assignment:', error);
        alert('Failed to add assignment. Please try again.');
    }
  }

  async function handleDeleteTask(taskId) {
    const assignmentToDelete = assignments.find(
      (assignment) => assignment._id === taskId
    );

    const confirmed = window.confirm(
      `Delete "${assignmentToDelete?.title ?? 'this assignment'}"? This cannot be undone.`
    );

    if (!confirmed) {
      return;
    }

    try {
      await axios.delete(
        `http://localhost:5000/api/assignments/${taskId}`
      );

      setAssignments((current) =>
        current.filter((assignment) => assignment._id !== taskId)
      );

      // Close the edit form or details modal if they show the deleted assignment.
      if (editingAssignment?._id === taskId) {
        setEditingAssignment(null);
      }
      if (viewingAssignment?._id === taskId) {
        setViewingAssignment(null);
      }

    } catch (error) {
      console.error('Error deleting assignment:', error);
      alert('Failed to delete assignment. Please try again.');
    }
  }

  async function handleStatusChange(taskId, newStatus) {
    try {
      const response = await axios.put(
        `http://localhost:5000/api/assignments/${taskId}`,
        { status: newStatus }
      );

      setAssignments((current) =>
        current.map((assignment) =>
          assignment._id === taskId
            ? response.data
            : assignment
        )
      );

    } catch (error) {
      console.error('Error updating assignment status:', error);
      alert('Failed to update assignment status. Please try again.');
    }
  }
  async function handleUpdateTask(taskId, updatedTask) {
  try {
    const response = await axios.put(
      `http://localhost:5000/api/assignments/${taskId}`,
      updatedTask
    );

    setAssignments((current) =>
      current.map((assignment) =>
        assignment._id === taskId ? response.data : assignment
      )
    );

    setEditingAssignment(null);

  } catch (error) {
    console.error('Error updating assignment:', error);
    alert('Failed to update assignment. Please try again.');
  }
}
  return (
    <div className={`dashboard ${darkMode ? 'dark-mode' : ''}`}>

      <Sidebar
        activePage={activePage}
        onNavigate={handleNavigate}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
      {sidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}
      <main className="main-content">
        <button
          className="mobile-menu-button"
          onClick={() => setSidebarOpen(true)}
          aria-label="Open navigation menu"
        >
          <Menu size={26} />
        </button>

        {isLoading && (
          <div className="status-message" role="status">
            Loading your assignments...
          </div>
        )}

        {loadError && (
          <div className="status-message error" role="alert">
            <span>{loadError}</span>
            <button type="button" onClick={retryLoadAssignments}>
              Try again
            </button>
          </div>
        )}

        {activePage === 'dashboard' && (
          <>

        <header className="welcome">
          <h1>Welcome to UniTrack!</h1>
          <p>Your University Life, Organized.</p>
        </header>
        {!editingAssignment && (
          <AddTaskForm onAddTask={handleAddTask} />
        )}
        {notificationsEnabled && (
          <Notifications assignments={assignments} />
        )}
              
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
            icon={<Clock />}
          />

          <SummaryCard
            title="Completed"
            count={completedTasks}
            icon={<CheckCircle />}
          />

        </section>

        <section className="progress-overview">
          <div className="progress-header">
            <h2>Assignment Progress</h2>
            <span>{completionPercentage}% Completed</span>
          </div>

          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${completionPercentage}%` }}
            ></div>
          </div>

          <p>
            {completedTasks} out of {totalTasks} assignments completed
          </p>
        </section>
        
        
        <section className="upcoming-tasks">
          <h2>Recent Assignments</h2>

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

          {!isLoading && recentAssignments.length === 0 && (
            <div className="empty-state">
              <ListTodo size={40} />
              <h3>No assignments found</h3>
              <p>
                {assignments.length === 0
                  ? 'Add your first assignment using the form above.'
                  : 'Try changing your search or status filter.'}
              </p>
            </div>
          )}

          {recentAssignments.map((assignment) => (
            <TaskCard
              key={assignment._id}
              title={assignment.title}
              subject={assignment.subject}
              dueDate={assignment.dueDate}
              status={assignment.status}
              onDelete={() => handleDeleteTask(assignment._id)}
              onStatusChange={(newStatus) => 
                handleStatusChange(assignment._id, newStatus)}
              onEdit={() => setEditingAssignment(assignment)}
              onView={() => setViewingAssignment(assignment)}
            />
          ))}

        </section>
          </>
        )}
        {editingAssignment && (
          <EditTaskForm
            key={editingAssignment._id}
            assignment={editingAssignment}
            onUpdateTask={handleUpdateTask}
            onCancel={() => setEditingAssignment(null)}
          />
        )}
        {activePage === 'tasks' && (
          <MyTasks
            assignments={assignments}
            onDelete={handleDeleteTask}
            onStatusChange={handleStatusChange}
            onEdit={(assignment) => setEditingAssignment(assignment)}
            onView={(assignment) => setViewingAssignment(assignment)}
          />
        )}
        {activePage === 'subjects' && (
          <Subjects assignments={assignments} />
        )}

        {activePage === 'settings' && (
          <Settings
            darkMode={darkMode}
            onToggleDarkMode={() => setDarkMode(!darkMode)}
            notificationsEnabled={notificationsEnabled}
            onToggleNotifications={() => setNotificationsEnabled(!notificationsEnabled)}
          />
        )}

        {viewingAssignment && (
          <TaskDetails
            assignment={viewingAssignment}
            onClose={() => setViewingAssignment(null)}
            onEdit={() => {
              setEditingAssignment(viewingAssignment);
              setViewingAssignment(null);
            }}
          />
        )}
      </main>

    </div>
  );
}

export default App;
