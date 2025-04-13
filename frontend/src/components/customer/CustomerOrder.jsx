import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './CustomerOrder.css';
import MealOrderPopup from './MealOrderPopup';

const CustomerOrder = () => {
  const { restaurantId } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')) || {});
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMeal, setSelectedMeal] = useState(null);
  const [cartItems, setCartItems] = useState([]);
  const [restaurant, setRestaurant] = useState({
    name: 'Restaurant Name',
    rating: 4.5
  });

  const mockMeals = [
    {
      id: 1,
      name: 'Deluxe Burger',
      description: 'A juicy beef patty with fresh lettuce, tomatoes, and our special sauce. Served with crispy fries.',
      price: 15.99,
      rating: 4.5,
      images: [],
      comments: [
        { user: 'x', rating: 5, text: 'Best burger in town!' },
        { user: 'y', rating: 4, text: 'Really good, but a bit pricey.' }
      ]
    },
    {
      id: 2,
      name: 'Name of The Meal',
      rating: 4.2,
      price: 12.99,
      isFavorite: true,
      image: 'placeholder'
    },
    {
      id: 3,
      name: 'Name of The Meal',
      rating: 4.8,
      price: 18.99,
      isFavorite: false,
      image: 'placeholder'
    },
    {
      id: 4,
      name: 'Name of The Meal',
      rating: 4.0,
      price: 9.99,
      isFavorite: true,
      image: 'placeholder'
    },
    {
      id: 5,
      name: 'Name of The Meal',
      rating: 4.6,
      price: 14.99,
      isFavorite: false,
      image: 'placeholder'
    },
    {
      id: 6,
      name: 'Name of The Meal',
      rating: 4.3,
      price: 16.99,
      isFavorite: false,
      image: 'placeholder'
    }
  ];

  const toggleFavorite = (mealId) => {
    const updatedMeals = mockMeals.map(meal => {
      if (meal.id === mealId) {
        return { ...meal, isFavorite: !meal.isFavorite };
      }
      return meal;
    });
  };

  const handleMealClick = (meal) => {
    setSelectedMeal(meal);
  };

  const handleClosePopup = () => {
    setSelectedMeal(null);
  };

  const handleAddToCart = (mealWithOptions) => {
    setCartItems([...cartItems, mealWithOptions]);
  };

  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + (item.quantity || 1), 0);
  };

  const getTotalPrice = () => {
    return cartItems
      .reduce((total, item) => total + (item.price * (item.quantity || 1)), 0)
      .toFixed(2);
  };

  return (
    <div className="customer-order">
      {/* Header */}
      <header className="header">
        <div className="header-left">
          <h1>Pina</h1>
          <div className="user-info">
            <span className="username">{user.username}</span>
            <span className="account-type">Customer</span>
          </div>
        </div>
        <div className="header-center">
          <div className="search-bar">
            <input 
              type="text" 
              placeholder="Name or Category Of the Meal"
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
              <span className="item-count">{getTotalPrice()} tl | {getTotalItems()} item</span>
            </button>
          </div>
        </div>
      </header>

      {/* Restaurant Name */}
      <div className="restaurant-header">
        <h2>{restaurant.name}</h2>
      </div>

      {/* Main Content */}
      <main className="main-content">
        <section className="meals-grid">
          {mockMeals.map((meal) => (
            <div key={meal.id} className="meal-card" onClick={() => handleMealClick(meal)}>
              <div className="meal-image">
                {meal.image ? (
                  <img src={meal.image} alt={meal.name} />
                ) : (
                  <div className="placeholder-image">No Image Available</div>
                )}
              </div>
              <div className="meal-info">
                <div className="meal-name-heart">
                  <h3>{meal.name}</h3>
                  <button 
                    className={`heart-button ${meal.isFavorite ? 'active' : ''}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite(meal.id);
                    }}
                  >
                    ♥
                  </button>
                </div>
                <div className="meal-details">
                  <span className="meal-rating">Rating : {meal.rating} / 5</span>
                  <div className="meal-price-add">
                    <span className="price">{meal.price.toFixed(2)}</span>
                    <button 
                      className="meal-card-add-button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleAddToCart({ ...meal, quantity: 1 });
                      }}
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </section>
      </main>

      {selectedMeal && (
        <MealOrderPopup
          meal={selectedMeal}
          onClose={handleClosePopup}
          onAddToCart={handleAddToCart}
        />
      )}
    </div>
  );
};

export default CustomerOrder; 