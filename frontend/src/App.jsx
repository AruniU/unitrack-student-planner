import './App.css';
import Sidebar from './components/Sidebar';
import {
  CheckCircle,
  Clock,
  ListTodo
} from 'lucide-react';
import SummaryCard from './components/SummaryCard';
import TaskCard from './components/TaskCard';
import { useState } from 'react';
import AddTaskForm from './components/AddTaskForm';
import MyTasks from './pages/MyTasks';
import Settings from './pages/Settings';
import Subjects from './pages/Subjects';

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activePage, setActivePage] = useState('dashboard');
  const [darkMode, setDarkMode] = useState(false);
  const [statusFilter, setStatusFilter] = useState('All');
  
  const [assignments, setAssignments] = useState([
  {
    id: 1,
    title: "Database Assignment",
    subject: "Database Management",
    dueDate: "28 December 2026",
    status: "Pending"
  },
  {
    id: 2,
    title: "Networking Project",
    subject: "Computer Networks",
    dueDate: "30 December 2026",
    status: "In Progress"
  },
  {
    id: 3,
    title: "Programming Assignment",
    subject: "Programming",
    dueDate: "2 January 2027",
    status: "Completed"
  }
  ]);

  const totalTasks = assignments.length;

  const pendingTasks = assignments.filter(
    (assignment) => assignment.status === "Pending"
  ).length;

  const completedTasks = assignments.filter(
    (assignment) => assignment.status === "Completed"
  ).length;

  const filteredAssignments = assignments.filter((assignment) => {
  const matchesSearch =
    assignment.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    assignment.subject.toLowerCase().includes(searchTerm.toLowerCase());

  const matchesStatus =
    statusFilter === 'All' || assignment.status === statusFilter;

  return matchesSearch && matchesStatus;
  });

  function handleAddTask(newTask) {
  setAssignments([...assignments, newTask]);
  }

  function handleDeleteTask(taskId) {
    setAssignments(
      assignments.filter((assignment) => assignment.id !== taskId)
    );
  }

  function handleStatusChange(taskId, newStatus) {
    setAssignments(
      assignments.map((assignment) =>
        assignment.id === taskId
          ? { ...assignment, status: newStatus }
          : assignment
      )
    );
  }
  return (
    <div className={`dashboard ${darkMode ? 'dark-mode' : ''}`}>

      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
      />

      <main className="main-content">
        {activePage === 'dashboard' && (
          <>

        <header className="welcome">
          <h1>Welcome to UniTrack!</h1>
          <p>Your University Life, Organized.</p>
        </header>
        <AddTaskForm onAddTask={handleAddTask} />
              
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
          title="Completed"
          count={completedTasks}
          icon={<CheckCircle />}
        />

        </section>


        
        
        <section className="upcoming-tasks">
          <h2>Upcoming Assignments</h2>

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

          {filteredAssignments.map((assignment) => (
            <TaskCard
              key={assignment.id}
              title={assignment.title}
              subject={assignment.subject}
              dueDate={assignment.dueDate}
              status={assignment.status}
              onDelete={() => handleDeleteTask(assignment.id)}
              onStatusChange={(newStatus) => 
                handleStatusChange(assignment.id, newStatus)}
            />
          ))}

        </section>
          </>
        )}
        {activePage === 'tasks' && (
          <MyTasks
            assignments={assignments}
            onDelete={handleDeleteTask}
            onStatusChange={handleStatusChange}
          />
        )}
        {activePage === 'subjects' && (
          <Subjects assignments={assignments} />
        )}

        {activePage === 'settings' && (
          <Settings
            darkMode={darkMode}
            onToggleDarkMode={() => setDarkMode(!darkMode)}
          />
        )}
      </main>

    </div>
  );
}

export default App;
