import React, { useState } from 'react';
import AdminCouriers from './AdminCouriers';
import AdminCustomers from './AdminCustomers';
import AdminRestaurants from './AdminRestaurants';
import AdminOrders from './AdminOrders';
import AdminReviews from './AdminReviews';
import AdminPendingApprovals from './AdminPendingApprovals';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('home');

  const renderTab = () => {
    switch (activeTab) {
      case 'home':
        return (
          <div className="dashboard-cards-container">
            <div className="dashboard-card">
              <div className="dashboard-icon">📦</div>
              <div className="dashboard-info">
                <div className="dashboard-number">75</div>
                <div className="dashboard-label">Total Orders</div>
                <div className="dashboard-change positive">↑ 4% (30 days)</div>
              </div>
            </div>
            <div className="dashboard-card">
              <div className="dashboard-icon">🚚</div>
              <div className="dashboard-info">
                <div className="dashboard-number">357</div>
                <div className="dashboard-label">Total Delivered</div>
                <div className="dashboard-change positive">↑ 4% (30 days)</div>
              </div>
            </div>
            <div className="dashboard-card">
              <div className="dashboard-icon">❌</div>
              <div className="dashboard-info">
                <div className="dashboard-number">65</div>
                <div className="dashboard-label">Total Canceled</div>
                <div className="dashboard-change negative">↓ 25% (30 days)</div>
              </div>
            </div>
            <div className="dashboard-card">
              <div className="dashboard-icon">💰</div>
              <div className="dashboard-info">
                <div className="dashboard-number">$128</div>
                <div className="dashboard-label">Total Revenue</div>
                <div className="dashboard-change negative">↓ 12% (30 days)</div>
              </div>
            </div>
          </div>
        );
      case 'customers':
        return <AdminCustomers />;
      case 'couriers':
        return <AdminCouriers />;
      case 'restaurants':
        return <AdminRestaurants />;
      case 'orders':
        return <AdminOrders />;
      case 'reviews':
        return <AdminReviews />;
      case 'approvals':
        return <AdminPendingApprovals />;
      default:
        return <div className="empty-content">Select a tab.</div>;
    }
  };

  return (
    <div className="admin-dashboard-top">
      <header className="top-navbar">
        <span className="brand">Pina Admin</span>
        <nav className="top-nav-links">
          <button onClick={() => setActiveTab('home')}>Home</button>
          <button onClick={() => setActiveTab('customers')}>Customers</button>
          <button onClick={() => setActiveTab('couriers')}>Couriers</button>
          <button onClick={() => setActiveTab('restaurants')}>Restaurants</button>
          <button onClick={() => setActiveTab('orders')}>Orders</button>
          <button onClick={() => setActiveTab('reviews')}>Reviews</button>
          <button onClick={() => setActiveTab('approvals')}>Pending Approvals</button>
        </nav>
      </header>

      <div className="divider" />
      <main className="admin-main-content">
        {renderTab()}
      </main>
    </div>
  );
};

export default AdminDashboard;