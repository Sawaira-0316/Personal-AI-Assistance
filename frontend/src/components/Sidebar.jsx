import "./sidebar.css";


function Sidebar() {
  return (
    <aside className="sidebar">

      {/* Logo */}
      <div className="sidebar-logo">
        <h2>AI Assistant</h2>
      </div>

      {/* Navigation */}
      <nav className="sidebar-nav">

        <ul>
          <li>
            <span>🏠</span>
            Dashboard
          </li>

          <li>
            <span>💬</span>
            New Chat
          </li>

          <li>
            <span>🕘</span>
            Chat History
          </li>

          <li>
            <span>⚙️</span>
            Settings
          </li>
        </ul>

      </nav>

      {/* Footer */}
      <div className="sidebar-footer">
        <p>AI Assistant v1.0</p>
      </div>

    </aside>
  );
}

export default Sidebar;
