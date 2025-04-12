import React from 'react';
import './CourierHome.css';

const CourierHome = () => {
  return (
    <div className="courier-dashboard">
      <header className="header">
        <div className="header-left">
          <h1>Pina</h1>
        </div>
        <div className="header-right">
          <div className="user-section">
            <span className="username">Courier Name</span>
          </div>
        </div>
      </header>
      
      <main className="main-content">
        <h2>Courier Dashboard</h2>
        {/* Add courier-specific content here */}
      </main>
    </div>
  );
};

export default CourierHome; 