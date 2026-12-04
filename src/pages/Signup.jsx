
import { useState } from "react";
import { Link } from "react-router-dom";
import "./signup.css";

function Signup() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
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

    if (formData.password !== formData.confirmPassword) {
      setMessage("Passwords do not match!");
      return;
    }

    setMessage("Form submitted successfully!");
  }

  return (
    <div className="auth-container">

      <div className="glow glow-one"></div>
      <div className="glow glow-two"></div>
      <div className="glow glow-three"></div>

      <div className="auth-card signup-card">

        <div className="auth-tabs">
          <span className="tab active">Sign up</span>
          <Link to="/login" className="tab">Sign in</Link>
        </div>

        <h1>Create account</h1>

        <p className="signup-subtitle">
          Join us and start your AI journey.
        </p>

        <form onSubmit={handleSubmit}>

          <div className="input-box">
            <span>♙</span>
            <input
              type="text"
              name="name"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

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
              placeholder="Create password"
              value={formData.password}
              onChange={handleChange}
              required
              minLength={8}
            />
          </div>

          <div className="input-box">
            <span>♙</span>
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm password"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
              minLength={8}
            />
          </div>

          <button type="submit" className="signin-button">
            Create Account
          </button>

          {message && (
            <p className="form-message">{message}</p>
          )}

        </form>

        <p className="signup-footer">
          Already have an account?
          <Link to="/login"> Sign in</Link>
        </p>

      </div>
    </div>
  );
}

export default Signup;
