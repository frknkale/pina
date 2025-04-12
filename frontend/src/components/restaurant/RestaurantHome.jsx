import React from 'react';
import './RestaurantHome.css';

const RestaurantHome = () => {
  return (
    <div className="restaurant-dashboard">
      <header className="header">
        <div className="header-left">
          <h1>Pina</h1>
        </div>
        <div className="header-right">
          <div className="user-section">
            <span className="username">Restaurant Name</span>
          </div>
        </div>
      </header>
      
      <main className="main-content">
        <h2>Restaurant Dashboard</h2>
        {/* Add restaurant-specific content here */}
      </main>
    </div>
  );
};

export default RestaurantHome; 