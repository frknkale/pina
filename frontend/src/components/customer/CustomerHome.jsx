import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './CustomerHome.css';

const CustomerHome = () => {
  const [isCategoryMenuOpen, setIsCategoryMenuOpen] = useState(false);
  const navigate = useNavigate();

  const toggleCategoryMenu = () => {
    setIsCategoryMenuOpen(!isCategoryMenuOpen);
  };

  const categories = [
    'Fast Food',
    'Traditional',
    'Desserts',
    'Beverages',
    // Add more categories as needed
  ];

  const handleRestaurantClick = (restaurantId) => {
    navigate(`/customer/restaurant/${restaurantId}`);
  };

  return (
    <div className="customer-home">
      {/* Header */}
      <header className="header">
        <div className="header-left">
          <h1>Pina</h1>
          <span className="account-type">Customer</span>
        </div>
        <div className="header-center">
          <div className="search-bar">
            <input 
              type="text" 
              placeholder="Name or Category Of the Meal"
              className="search-input"
            />
            <button className="search-button">
              <span>🔍</span>
            </button>
          </div>
        </div>
        <div className="header-right">
          <div className="cart-section">
            <button className="cart-button">
              <span>🛒</span>
              <span className="item-count">x tl | # item</span>
            </button>
          </div>
          <div className="user-section">
            <span className="username">Username</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="main-content">
        <div className="content-header">
          <div className="category-dropdown">
            <button 
              className={`category-button ${isCategoryMenuOpen ? 'active' : ''}`}
              onClick={toggleCategoryMenu}
            >
              Category
              <span className="dropdown-arrow">▼</span>
            </button>
            {isCategoryMenuOpen && (
              <ul className="category-list">
                {categories.map((category, index) => (
                  <li key={index} onClick={() => {
                    // Handle category selection
                    setIsCategoryMenuOpen(false);
                  }}>
                    {category}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Restaurants Section */}
        <section className="restaurants-section">
          <h2>Restaurants</h2>
          <div className="restaurant-grid">
            {[1, 2, 3, 4, 5, 6].map((index) => (
              <div 
                key={index} 
                className="restaurant-card"
                onClick={() => handleRestaurantClick(index)}
                style={{ cursor: 'pointer' }}
              >
                <div className="restaurant-image">
                  <div className="placeholder-image">
                    Restaurant Photo
                  </div>
                </div>
                <div className="restaurant-info">
                  <div className="restaurant-name-heart">
                    <h3>Name of The Restaurant</h3>
                    <button 
                      className="heart-button"
                      onClick={(e) => {
                        e.stopPropagation(); // Prevent card click when clicking heart
                      }}
                    >
                      ♥
                    </button>
                  </div>
                  <div className="restaurant-rating">
                    Rating : x / 5
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default CustomerHome; 