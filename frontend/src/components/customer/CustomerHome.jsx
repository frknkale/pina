import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './CustomerHome.css';

const CustomerHome = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')) || {});
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All' },
    { id: 'fastfood', name: 'Fast Food' },
    { id: 'traditional', name: 'Traditional' },
    { id: 'desserts', name: 'Desserts' },
    { id: 'beverages', name: 'Beverages' },
    { id: 'healthy', name: 'Healthy' }
  ];

  const mockRestaurants = [
    {
      id: 1,
      name: 'Name Of The Restaurant',
      rating: 4.5,
      isFavorite: true,
      category: 'fastfood',
      image: 'placeholder'
    },
    {
      id: 2,
      name: 'Name Of The Restaurant',
      rating: 4.2,
      isFavorite: false,
      category: 'traditional',
      image: 'placeholder'
    },
    {
      id: 3,
      name: 'Name Of The Restaurant',
      rating: 4.8,
      isFavorite: true,
      category: 'desserts',
      image: 'placeholder'
    },
    {
      id: 4,
      name: 'Name Of The Restaurant',
      rating: 4.0,
      isFavorite: false,
      category: 'beverages',
      image: 'placeholder'
    },
    {
      id: 5,
      name: 'Name Of The Restaurant',
      rating: 4.6,
      isFavorite: false,
      category: 'healthy',
      image: 'placeholder'
    },
    {
      id: 6,
      name: 'Name Of The Restaurant',
      rating: 4.3,
      isFavorite: true,
      category: 'fastfood',
      image: 'placeholder'
    }
  ];

  const toggleFavorite = (restaurantId) => {
    const updatedRestaurants = mockRestaurants.map(restaurant => {
      if (restaurant.id === restaurantId) {
        return { ...restaurant, isFavorite: !restaurant.isFavorite };
      }
      return restaurant;
    });
  };

  const filteredRestaurants = selectedCategory === 'all' 
    ? mockRestaurants 
    : mockRestaurants.filter(restaurant => restaurant.category === selectedCategory);

  const handleRestaurantClick = (restaurantId) => {
    navigate(`/customer/restaurant/${restaurantId}`);
  };

  return (
    <div className="customer-home">
      {/* Header */}
      <header className="header">
        <div className="header-left">
          <h1>Pina</h1>
        </div>
        <div className="header-center">
          <div className="search-bar">
            <input 
              type="text" 
              placeholder="What would you like to have today ..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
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
              <span className="item-count">0 tl | 0 item</span>
            </button>
          </div>
          <div className="user-section">
            <span className="username">{user.username}</span>
          </div>
        </div>
      </header>

      {/* Category Filter */}
      <div className="category-filter">
        {categories.map(category => (
          <button
            key={category.id}
            className={`category-filter-button ${selectedCategory === category.id ? 'active' : ''}`}
            onClick={() => setSelectedCategory(category.id)}
          >
            {category.name}
          </button>
        ))}
      </div>

      {/* Main Content */}
      <main className="main-content">
        <h2>Restaurants</h2>
        <section className="restaurants-grid">
          {filteredRestaurants.map((restaurant) => (
            <div 
              key={restaurant.id} 
              className="restaurant-card"
              onClick={() => handleRestaurantClick(restaurant.id)}
              style={{ cursor: 'pointer' }}
            >
              <div className="meal-section-tag">Meal Section</div>
              <div className="restaurant-image">
                <div className="placeholder-image">
                  Restaurant Photo
                </div>
              </div>
              <div className="restaurant-info">
                <div className="restaurant-name-heart">
                  <h3>{restaurant.name}</h3>
                  <button 
                    className={`heart-button ${restaurant.isFavorite ? 'active' : ''}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite(restaurant.id);
                    }}
                  >
                    ♥
                  </button>
                </div>
                <div className="restaurant-rating">
                  Rating : {restaurant.rating} / 5
                </div>
              </div>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
};

export default CustomerHome; 