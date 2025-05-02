import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/auth/Login';
import Register from './components/auth/Register';
import CustomerHome from './components/customer/CustomerHome';
import CustomerOrder from './components/customer/CustomerOrder';
import CustomerPlacingOrder from './components/customer/CustomerPlacingOrder';
import RestaurantHome from './components/restaurant/RestaurantHome';
import RestaurantMenu from './components/restaurant/RestaurantMenu';
import RestaurantCouriers from './components/restaurant/RestaurantCouriers';
import RestaurantTrackOrders from './components/restaurant/RestaurantTrackOrders';
import CourierHome from "./components/courier/CourierHome";
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/customer" element={<CustomerHome />} />
        <Route path="/customer/restaurant/:restaurantId" element={<CustomerOrder />} />
        <Route path="/customer/place-order" element={<CustomerPlacingOrder />} />
        <Route path="/restaurant" element={<RestaurantHome />} />
        <Route path="/restaurant/menu" element={<RestaurantMenu />} />
        <Route path="/restaurant/couriers" element={<RestaurantCouriers />} />
        <Route path="/restaurant/orders" element={<RestaurantTrackOrders />} />
        <Route path="/courier" element={<CourierHome />} />
        <Route path="/" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
}

export default App; 