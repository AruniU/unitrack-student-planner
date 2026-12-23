import {
  LayoutDashboard,
  ClipboardList,
  BookOpen,
  Settings
} from 'lucide-react';

function Sidebar({ activePage, onNavigate }) {
  return (
    <aside className="sidebar">
      <h2>UniTrack</h2>

      <nav>
        <a
          href="#"
          className={activePage === 'dashboard' ? 'active' : ''}
          onClick={(event) => {
            event.preventDefault();
            onNavigate('dashboard');
          }}
        >
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </a>

        <a
          href="#"
          className={activePage === 'tasks' ? 'active' : ''}
          onClick={(event) => {
            event.preventDefault();
            onNavigate('tasks');
          }}
        >
          <ClipboardList size={20} />
          <span>My Tasks</span>
        </a>

        <a
          href="#"
          className={activePage === 'subjects' ? 'active' : ''}
          onClick={(event) => {
            event.preventDefault();
            onNavigate('subjects');
          }}
        >
          <BookOpen size={20} />
          <span>Subjects</span>
        </a>

        <a
          href="#"
          className={activePage === 'settings' ? 'active' : ''}
          onClick={(event) => {
            event.preventDefault();
            onNavigate('settings');
          }}
        >
          <Settings size={20} />
          <span>Settings</span>
        </a>
      </nav>
    </aside>
  );
}

export default Sidebar;