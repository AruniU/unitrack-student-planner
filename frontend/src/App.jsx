import './App.css';
import {
  LayoutDashboard,
  ClipboardList,
  BookOpen,
  Settings,
  CheckCircle,
  Clock,
  ListTodo
} from 'lucide-react';

function App() {
  return (
    <div className="dashboard">

      <aside className="sidebar">
        <h2>UniTrack</h2>

        <nav>
          <a href="#" className="active">
            <LayoutDashboard size={20} />
            <span>Dashboard</span>
          </a>

          <a href="#">
            <ClipboardList size={20} />
            <span>My Tasks</span>
          </a>

          <a href="#">
            <BookOpen size={20} />
            <span>Subjects</span>
          </a>

          <a href="#">
            <Settings size={20} />
            <span>Settings</span>
          </a>
        </nav>
      </aside>

      <main className="main-content">

        <header className="welcome">
          <h1>Welcome to UniTrack!</h1>
          <p>Your University Life, Organized.</p>
        </header>

        <section className="summary-cards">

          <div className="card">
            <ListTodo size={25} />
            <h3>Total Tasks</h3>
            <p>12</p>
          </div>

          <div className="card">
            <Clock size={25} />
            <h3>Pending Tasks</h3>
            <p>5</p>
          </div>

          <div className="card">
            <CheckCircle size={25} />
            <h3>Completed Tasks</h3>
            <p>7</p>
          </div>

        </section>

        <section className="upcoming-tasks">
          <h2>Upcoming Assignments</h2>

          <div className="task">
            <h3>Database Assignment</h3>
            <p>Subject: Database Management</p>
            <p>Due: 28 December 2026</p>
          </div>

          <div className="task">
            <h3>Networking Project</h3>
            <p>Subject: Computer Networks</p>
            <p>Due: 30 December 2026</p>
          </div>

        </section>

      </main>

    </div>
  );
}

export default App;
