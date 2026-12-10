
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Login from "./pages/login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Chat from "./pages/chat";

import "./App.css";

function App() {
  return (
    <BrowserRouter>

      <nav className="main-navbar">
  <div className="navbar-logo">
    AI Assistant
  </div>

  <div className="nav-links">
    <Link to="/login">Login</Link>
    <Link to="/signup">Signup</Link>
    <Link to="/dashboard">Dashboard</Link>
    <Link to="/chat">AI Chat</Link>
  </div>
</nav>

      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/chat" element={<Chat />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;
