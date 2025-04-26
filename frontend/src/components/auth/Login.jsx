import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Auth.css';
import axios from 'axios';
import RestaurantService from "../services/restaurantService";
import CustomerService from "../services/customerService";
import OrderService from "../services/orderService";
import api from "../api_access/api";

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const [error, setError] = useState('');

  const handleChange = async (e) => {
    // await RestaurantService.createRestaurant({
    //   username: "safdsfda",
    //   email: "example@google.com",
    //   phoneNumber: "5555",
    //   active: true,
    //   name: "Zeynep",
    //   description: "A lovly place"
    // });
    // await CustomerService.createCustomer({
    //   username: "pğlö",
    //   email: "example@google.com",
    //   active: true,
    //   description: "A lovly place"
    // });
    // let test2 = RestaurantService.getAllRestaurants();
    // console.log((await test2).data)
    // await RestaurantService.addMenuItem(1,{description:"test"})
    // let menuItem = await RestaurantService.getRestaurantMenu(1);
    // console.log(menuItem.data);
    // await RestaurantService.updateMenuItem(1,3,{description:"test2"})
    // menuItem = await RestaurantService.getRestaurantMenu(1);
    // console.log(menuItem.data);
    // let res = await RestaurantService.searchRestaurants("Zey")

    let res = await CustomerService.getAllCustomers();
    console.log(res.data);

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    //TODO: DO NOT USE AXİOS DİRECTLY, USE APİ İNSTEAD

    // try {
    //   const response = await axios.post('http://localhost:8080/api/auth/login', formData);
    //
    //   // Store auth data
    //   localStorage.setItem('user', JSON.stringify(response.data.user));
    //   localStorage.setItem('token', response.data.token);
    //
    //   // Navigate based on account type
    //   switch (response.data.user.accountType) {
    //     case 'customer':
    //       navigate('/customerHome');
    //       break;
    //     case 'restaurant':
    //       navigate('/restaurantHome');
    //       break;
    //     case 'courier':
    //       navigate('/courierHome');
    //       break;
    //     default:
    //       navigate('/');
    //   }
    // } catch (error) {
    //   setError(error.response?.data?.message || 'Login failed. Please check your credentials and try again.');
    // }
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
          {error && <div className="error-message">{error}</div>}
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