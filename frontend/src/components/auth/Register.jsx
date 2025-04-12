import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './Auth.css';

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    accountType: '',
    username: '',
    password: '',
    nameAndSurname: '',
    email: '',
    phoneNumber: '',
    address: ''
  });

  const accountTypes = [
    { value: 'courier', label: 'Courier' },
    { value: 'restaurant', label: 'Restaurant' },
    { value: 'customer', label: 'Customer' }
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: Implement registration logic with backend
    console.log('Form submitted:', formData);
    
    // For now, simulate successful registration and auto-login
    // In a real application, you would:
    // 1. Send registration data to backend
    // 2. On success, either:
    //    a) Get auth token from registration response
    //    b) Or automatically log in the user
    // 3. Store auth token/user data
    // 4. Redirect to appropriate page

    // Simulate successful registration and redirect to customer home
    navigate('/customer');
  };

  const showAddressField = formData.accountType === 'customer' || formData.accountType === 'restaurant';

  return (
    <div className="auth-container">
      <div className="auth-header">
        <h1>Pina</h1>
      </div>
      <div className="auth-content">
        <div className="account-type-section">
          <h2>Please Select Your Account Type</h2>
          <div className="select-wrapper">
            <select
              name="accountType"
              value={formData.accountType}
              onChange={handleChange}
              className="account-type-select"
              required
            >
              <option value="" disabled>Select account type</option>
              {accountTypes.map((type) => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="auth-form-container">
          <h2>Register Form</h2>
          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-grid">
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
              <div className="form-group">
                <label>Name and Surname</label>
                <input
                  type="text"
                  name="nameAndSurname"
                  value={formData.nameAndSurname}
                  onChange={handleChange}
                  className="input-field"
                  required
                />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="input-field"
                  required
                />
              </div>
              <div className="form-group">
                <label>Phone Number</label>
                <input
                  type="tel"
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  className="input-field"
                  required
                />
              </div>
              {showAddressField && (
                <div className="form-group">
                  <label>Address</label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    className="input-field"
                    required
                  />
                </div>
              )}
            </div>
            <button type="submit" className="submit-button">
              Register
            </button>
            <p className="login-link">
              Already have an account? <Link to="/login">Back to Login</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register; 