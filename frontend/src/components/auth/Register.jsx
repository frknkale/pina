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
  const [error, setError] = useState('');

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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      // Simulate successful registration
      console.log('Registration data:', formData);
      
      // Simulate storing user data
      const mockUserData = {
        ...formData,
        id: Math.floor(Math.random() * 1000),
        token: 'mock-token-' + Math.random().toString(36).substr(2, 9)
      };
      
      localStorage.setItem('user', JSON.stringify(mockUserData));
      localStorage.setItem('token', mockUserData.token);

      // Navigate based on account type
      switch (formData.accountType) {
        case 'customer':
          navigate('/customer');
          break;
        case 'restaurant':
          navigate('/restaurant');
          break;
        case 'courier':
          navigate('/courier');
          break;
        default:
          throw new Error('Invalid account type');
      }
    } catch (error) {
      setError(error.message || 'Registration failed. Please try again.');
    }
  };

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
          {error && <div className="error-message" style={{ color: 'red', marginBottom: '10px' }}>{error}</div>}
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
                  type="text"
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
                  type="text"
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
                  type="text"
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  className="input-field"
                  required
                />
              </div>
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