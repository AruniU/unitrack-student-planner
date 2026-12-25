import {
  User,
  Palette,
  Bell,
  Info
} from 'lucide-react';

function Settings({
  darkMode,
  onToggleDarkMode,
  notificationsEnabled,
  onToggleNotifications
}) {
  return (
    <div className="page-content">
      <header className="page-header">
        <div>
          <h1>Settings</h1>
          <p>Manage your preferences and customize UniTrack.</p>
        </div>
      </header>

      <div className="settings-container">

        <section className="setting-card">
          <div className="setting-heading">
            <User size={22} />
            <div>
              <h3>Account Settings</h3>
              <p>Manage your personal information.</p>
            </div>
          </div>

          <div className="setting-detail">
            <span>Student profile</span>
            <strong>Coming soon</strong>
          </div>
        </section>

        <section className="setting-card">
          <div className="setting-heading">
            <Palette size={22} />
            <div>
              <h3>Appearance</h3>
              <p>Customize how UniTrack looks.</p>
            </div>
          </div>

          <div className="setting-option">
            <div>
              <strong>Dark Mode</strong>
              <p>Use a darker appearance across the application.</p>
            </div>

            <label className="toggle-switch">
              <input
                type="checkbox"
                checked={darkMode}
                onChange={onToggleDarkMode}
                aria-label="Dark mode"
              />
              <span className="toggle-slider"></span>
            </label>
          </div>
        </section>

        <section className="setting-card">
          <div className="setting-heading">
            <Bell size={22} />
            <div>
              <h3>Notifications</h3>
              <p>Manage your assignment reminders.</p>
            </div>
          </div>

          <div className="setting-option">
            <div>
              <strong>Assignment reminders</strong>
              <p>Receive reminders about upcoming and overdue assignments.</p>
            </div>

            <label className="toggle-switch">
              <input
                type="checkbox"
                checked={notificationsEnabled}
                onChange={onToggleNotifications}
                aria-label="Assignment reminders"
              />
              <span className="toggle-slider"></span>
            </label>
          </div>
        </section>

        <section className="setting-card">
          <div className="setting-heading">
            <Info size={22} />
            <div>
              <h3>About UniTrack</h3>
              <p>Your University Life, Organized.</p>
            </div>
          </div>

          <div className="setting-detail">
            <span>Application version</span>
            <strong>1.0.0</strong>
          </div>
        </section>

      </div>
    </div>
  );
}

export default Settings;
