import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Auth.css';

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: Implement actual login logic with backend
    
    // For now, simulate login and redirect to customer home
    navigate('/customer');
  };

  return (
    <div className="auth-container">
      <div className="auth-header">
        <h1>Pina</h1>
      </div>
      <div className="auth-content">
        <div className="welcome-section">
          <h2>Hi!</h2>
          <h3>Welcome To Pina</h3>
          <p>Craving something delicious?</p>
          <p>Pina brings your favorite restaurants straight to your doorstep.</p>
          <p>Browse through a variety of cuisines, place your order in seconds, and enjoy fast, reliable delivery.</p>
        </div>
        <div className="auth-form-container">
          <h2>Login</h2>
          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label>Username</label>
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                className="input-field"
                required
              />
            </div>
            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="input-field"
                required
              />
            </div>
            <button type="submit" className="submit-button">
              Submit
            </button>
            <p className="register-link">
              If you don't have an account <Link to="/register">Register</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login; 