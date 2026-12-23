import {
  LayoutDashboard,
  ClipboardList,
  BookOpen,
  Settings
} from 'lucide-react';

function Sidebar() {
  return (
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
  );
}

export default Sidebar;
