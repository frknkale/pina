import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/auth/Login';
import Register from './components/auth/Register';
import CustomerHome from './components/customer/CustomerHome';
import CustomerOrder from './components/customer/CustomerOrder';
import CustomerPlacingOrder from './components/customer/CustomerPlacingOrder';
import CustomerTrackOrder from './components/customer/CustomerTrackOrder';
import RestaurantHome from './components/restaurant/RestaurantHome';
import CourierHome from "./components/courier/CourierHome";
import AdminDashboard from './components/admin/AdminDashboard';
import AdminCouriers from './components/admin/AdminCouriers';
import AdminRestaurants from './components/admin/AdminRestaurants';
import AdminCustomers from './components/admin/AdminCustomers';
import AdminReviews from './components/admin/AdminReviews';
import AdminOrders from './components/admin/AdminOrders';
import AdminPendingApprovals from './components/admin/AdminPendingApprovals';
import AdminCustomerDetail from './components/admin/AdminCustomerDetail';
import AdminRestaurantDetail from './components/admin/AdminRestaurantDetail';
import AdminCourierDetail from './components/admin/AdminCourierDetail';
import CustomerManageProfile from './components/customer/CustomerManageProfile';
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
        <Route path="/customer/track-order" element={<CustomerTrackOrder />} />
        <Route path="/restaurant" element={<RestaurantHome />} />
        <Route path="/courier" element={<CourierHome />} />
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/couriers" element={<AdminCouriers />} />
        <Route path="/admin/restaurants" element={<AdminRestaurants />} />
        <Route path="/admin/customers" element={<AdminCustomers />} />
        <Route path="/admin/reviews" element={<AdminReviews />} />
        <Route path="/admin/approvals" element={<AdminPendingApprovals />} />
        <Route path="/customer/manage-profile" element={<CustomerManageProfile />} />
        <Route path="/admin/orders" element={<AdminOrders />} />
        <Route path="/admin/customers/:id" element={<AdminCustomerDetail />} />
        <Route path="/admin/restaurants/:id" element={<AdminRestaurantDetail />} />
        <Route path="/admin/couriers/:id" element={<AdminCourierDetail />} />
      </Routes>
    </Router>
  );
}

export default App; 