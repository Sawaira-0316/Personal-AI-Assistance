
import Sidebar from "../components/Sidebar";
import "./Dashboard.css";

function Dashboard() {
  return (
    <div className="dashboard-container">

      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main className="dashboard-main">

        {/* Top Navbar */}
        <header className="dashboard-header">
          <h2>Dashboard</h2>

          <div className="user-profile">
            <span>👤</span>
            <p>Welcome, User</p>
          </div>
        </header>

        {/* Welcome Section */}
        <section className="welcome-section">
          <h1>Welcome to AI Assistant!</h1>
          <p>
            Your intelligent workspace for AI-powered conversations.
          </p>
        </section>

        {/* Feature Cards */}
        <section className="dashboard-cards">

          <div className="dashboard-card">
            <span>💬</span>
            <h3>Start New Chat</h3>
            <p>Start a conversation with your AI assistant.</p>
          </div>

          <div className="dashboard-card">
            <span>🕘</span>
            <h3>Recent Conversations</h3>
            <p>Access your previous conversations.</p>
          </div>

          <div className="dashboard-card">
            <span>🤖</span>
            <h3>AI Features</h3>
            <p>Explore intelligent AI capabilities.</p>
          </div>

        </section>

      </main>
    </div>
  );
}

export default Dashboard;
