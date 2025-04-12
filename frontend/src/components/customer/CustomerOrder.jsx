import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import './CustomerOrder.css';

const CustomerOrder = () => {
  const { restaurantId } = useParams();
  const [isCategoryMenuOpen, setIsCategoryMenuOpen] = useState(false);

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

  return (
    <div className="customer-order">
      {/* Header */}
      <header className="header">
        <div className="header-left">
          <h1>Pina</h1>
          <span className="account-type">Username</span>
        </div>
      </header>

      {/* Restaurant Name and Search Section */}
      <div className="restaurant-header">
        <h2 className="restaurant-title">Restaurant Name</h2>
        <div className="search-section">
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
          <div className="cart-info">
            <span className="cart-total">x tl</span>
            <span className="cart-items"># item</span>
          </div>
        </div>
      </div>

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
                    setIsCategoryMenuOpen(false);
                  }}>
                    {category}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Meals Grid */}
        <div className="meals-grid">
          {[1, 2, 3, 4, 5, 6].map((index) => (
            <div key={index} className="meal-card">
              <div className="meal-section-tag">Meal Section</div>
              <div className="meal-image">
                <div className="placeholder-image">
                  Meal's Photo
                </div>
              </div>
              <div className="meal-info">
                <div className="meal-name-heart">
                  <h3>Name of The Meal</h3>
                  <button className="heart-button">♥</button>
                </div>
                <div className="meal-details">
                  <span className="meal-rating">Rating : x / 5</span>
                  <span className="price-section">
                    PRICE <button className="add-button">+</button>
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default CustomerOrder; 