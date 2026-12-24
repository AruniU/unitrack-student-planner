import {
  LayoutDashboard,
  ClipboardList,
  BookOpen,
  Settings
} from 'lucide-react';

function Sidebar({ activePage, onNavigate, isOpen, onClose }) {
  function handleNavigation(page) {
    onNavigate(page);
    onClose();
  }

  return (
    <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
      <div className="sidebar-header">
        <h2>UniTrack</h2>
      </div>

      <nav>
        <a
          href="#"
          className={activePage === 'dashboard' ? 'active' : ''}
          onClick={(event) => {
            event.preventDefault();
            handleNavigation('dashboard');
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
            handleNavigation('tasks');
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
            handleNavigation('subjects');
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
            handleNavigation('settings');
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