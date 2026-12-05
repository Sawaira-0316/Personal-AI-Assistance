
import { useState } from "react";
import { Link } from "react-router-dom";
import "./login.css";

function Login() {

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const [message, setMessage] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value
    });
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!formData.email || !formData.password) {
      setMessage("Please fill all fields.");
      return;
    }

    setMessage("Login form submitted successfully!");
  }

  return (
    <div className="auth-container">

      <div className="glow glow-one"></div>
      <div className="glow glow-two"></div>
      <div className="glow glow-three"></div>

      <div className="auth-card">

        <div className="auth-tabs">
          <Link to="/signup" className="tab">Sign up</Link>
          <span className="tab active">Sign in</span>
        </div>

        <h1>Welcome back</h1>

        <form onSubmit={handleSubmit}>

          <div className="input-box">
            <span>✉</span>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-box">
            <span>♙</span>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <div className="login-options">
            <label>
              <input type="checkbox" />
              Remember me
            </label>

            <a href="#forgot">Forgot password?</a>
          </div>

          <button type="submit" className="signin-button">
            Sign in
          </button>

          {message && (
            <p className="form-message">{message}</p>
          )}

        </form>

        <div className="divider">
          <span></span>
          OR CONTINUE WITH
          <span></span>
        </div>

        <div className="social-buttons">
          <button type="button">🌐 Google</button>
          <button type="button"> Apple</button>
        </div>

        <p className="signup-footer">
          Don't have an account?
          <Link to="/signup"> Sign up</Link>
        </p>

      </div>
    </div>
  );
}

export default Login;
