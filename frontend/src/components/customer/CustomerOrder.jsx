  import React, { useState, useEffect } from 'react';
  import { useParams, useNavigate } from 'react-router-dom';
  import './CustomerOrder.css';
  import MealOrderPopup from './MealOrderPopup';

  import CustomerService from '../services/customerService';
  import RestaurantService from '../services/restaurantService';
  import OrderService from '../services/orderService';

  const CustomerOrder = () => {


    const [searchQuery, setSearchQuery] = useState('');
    const [customer , setCustomer] = useState({});
    const [restaurant , setRestaurant] = useState({});
    const [menuitems, setMenuItems] = useState([]);

    const [cartItems, setCartItems] = useState([]);  // keeping items on frontendside  count - reset , ekstradan quantity özelliğiyle ekleniyor

    const [selectedMeal, setSelectedMeal] = useState(null); // güncel olarak seçilmiş olan menu anlamında pop-up yani


    const restaurantid = localStorage.getItem('restaurantid');
    const customerId = localStorage.getItem('customerid');

    // getting customer 
    useEffect(() => {
      if (customerId) {
        CustomerService.getCustomer(customerId)
          .then(response => {
            setCustomer(response.data);
          })
          .catch(error => {
            console.error("Error fetching customer:", error);
          });
      }
    }, []);


    // getting restaurant
    useEffect(() => {
      if (restaurantid) {
        RestaurantService.getRestaurant(restaurantid)
          .then(response => {
            setRestaurant(response.data);
          })
          .catch(error => {
            console.error("Error fetching restaurant:", error);
          });
      }
    }, []);

    //getting meals
    useEffect(() => { 
      if (restaurantid) {
        RestaurantService.getRestaurantMenu(restaurantid)
          .then(response => {
            setMenuItems(response.data);
            console.log('Menu items data:', response.data);
          })
          .catch(error => {
            console.error("Error fetching customer:", error);
          });
      }
    }, []);



    const handleAddToCart = (meal, quantity, customizationNote) => {
      const mealWithOptions = {
        ...meal,
        quantity: quantity || 1,
        customizationNote: customizationNote ?? '', // ensure it's always a string ub tcan be man. in the popup
      };
    
      setCartItems(prevItems => {
        const existingIndex = prevItems.findIndex(item => item.id === mealWithOptions.id);
    
        if (existingIndex !== -1) {
          // Update quantity and note for existing item
          const updatedItems = [...prevItems];
          updatedItems[existingIndex] = {
            ...updatedItems[existingIndex],
            quantity: updatedItems[existingIndex].quantity + mealWithOptions.quantity,
            customizationNote: mealWithOptions.customizationNote || '', // keep empty if not provided
          };
          return updatedItems;
        }
    
        // Add new item
        return [...prevItems, mealWithOptions];
      });
    };


    const handlePlaceOrder = () => {
      //Order Items kısmı


      OrderService.placeOrder(customerId,restaurantid,customer.address,)





    };














    /*
    const navigate = useNavigate();

    const toggleFavorite = (mealId) => {
      const updatedMeals = mockMeals.map(meal => {
        if (meal.id === mealId) {
          return { ...meal, isFavorite: !meal.isFavorite };
        }
        return meal;
      });
    };
    */


    const handleClosePopup = () => {
      setSelectedMeal(null);
    };


    const handleMealClick = (meal) => {
      setSelectedMeal(meal);
    };



    const resetCart = () => {
      setCartItems([]);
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
        <header className="header">
          <div className="header-left">
            <h1>Pina</h1>
            <div className="user-info">
              <span className="username">{customer.username}</span>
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
              <button className="cart-button" onClick={handlePlaceOrder}>
                <span>🛒</span>
                <span className="item-count">{getTotalPrice()} tl | {getTotalItems()} item</span>
              </button>
              <button className="reset-cart-button" onClick={resetCart}>
              Reset Basket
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
          {menuitems.map((meal) => (
            <div key={meal.id} className="meal-card" onClick={() => handleMealClick(meal)} >
              <div className="meal-image">
                {meal.imageUrl && meal.imageUrl.startsWith('https') ? 
                (<img src={meal.imageUrl} alt={meal.name} /> ) : 
                (<div className="placeholder-image">No Image Available</div>)}
              </div>
              <div className="meal-info">
                <div className="meal-name-heart">
                  <h3>{meal.name}</h3>
                  {/*   FAVORI İÇİN GUNCEL MENUITEM VEYA ORDERITEMLARDA Favori özelliği yok
                  <button 
                    className={`heart-button ${meal.isFavorite ? 'active' : ''}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite(meal.id);
                    }}
                  >
                    ♥
                  </button>
                  */}
                </div>
                <div className="meal-details">
                  <div className="meal-price-add">
                    <span className="price">{meal.price} TL</span>
                    <button 
                      className="meal-card-add-button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleAddToCart({...meal , quantity : 1 , customizationNote : ''});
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