import React, { useState , useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './CustomerHome.css';
import axios from 'axios';

import CustomerService from '../services/customerService'
import RestaurantService from '../services/restaurantService';
import OrderService from '../services/orderService';
import CustomerTrackOrder from './CustomerTrackOrder';






const CustomerHome = () => {
  const navigate = useNavigate()

  const customerId = localStorage.getItem("userId"); // Login ederken customer'in id'sine erişim olduğunu varsayıyoruz.
  
  const [searchQuery, setSearchQuery] = useState('');
  const [customer, setCustomer] = useState({});
  const [restaurants , setRestaurants] = useState([]);





  // listing restaurants
  useEffect(() => {
    axios.get("http://localhost:8080/api/restaurants")
      .then(response => {
        setRestaurants(response.data);
      })
      .catch(error => {
        console.error("Error fetching restaurants:", error);
      });

    
      setRestaurants(restaurants.map(item => {item.name = item.username}));
  }, []);

  // reach current customer 
  useEffect(() => {
    CustomerService.getCustomer(customerId)
      .then(response => {
        setCustomer(response.data);
      })
      .catch(error => {
        console.error("Failed to fetch customer:", error);
      });
  }, [customerId]);



  useEffect(() => {
    RestaurantService.searchRestaurants(searchQuery)
    .then(response => {
      setRestaurants(response.data);
    })
    .catch(error => {
      console.error("Error searching restaurants:", error);
    })}  ,[searchQuery]
  )
  
  
   
  useEffect(() => {
    console.log(`Customer name is: ${customer.firstName}`);
  }, [customer]);

 
  
   /*
  const toggleFavorite = (restaurantId) => {
    const updatedRestaurants = mockRestaurants.map(restaurant => {
      if (restaurant.id === restaurantId) {
        return { ...restaurant, isFavorite: !restaurant.isFavorite };
      }
      return restaurant;
    });
  };
   */

  const goToPlaceOrder = () => {
    navigate('/customer/place-order');
  }

  const handleTrackOrderClick = () => {
    localStorage.setItem("customerid",customerId)
    navigate('/customer/track-order');
  }



  // before navigating to page we need restaurant id and customer id 
  const handleRestaurantClick = (restaurantId) => {
    localStorage.setItem("customerid" , customerId)
    localStorage.setItem("restaurantid", restaurantId)

    navigate(`/customer/restaurant/${restaurantId}`);
  };


  const handleNavigateToProfile = () => {
    localStorage.setItem('customerid', customerId);
    navigate('/customer/manage-profile');
  };





  return (
    <div className="customer-home">
    {/* Header */}
    <header className="header">
      <div className="header-left">
        <h1>Pina</h1>
        <div className="user-info" onClick={handleNavigateToProfile} style={{ cursor: 'pointer' }} >
            <span className="username">{customer.firstName}</span>
            <span className="account-type">Customer</span>
        </div>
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
          <span>🔍 </span>
        </div>
      </div>
      <div className="header-right">
        <div className="order-now-section" onClick={handleTrackOrderClick}>
            <button>
              Track Order
            </button>
        </div>
        <div className="">
          <button className="cart-button" onClick={goToPlaceOrder}>
            <span>🛒</span>
            {/*<span className="item-count">0 tl | 0 item</span>   BU KISIM DAHA SONRA EKLENECEK*/}
          </button>
        </div>
        
      </div>
    </header> 
   
   

    {/* Main Content */}
    <main className="main-content">
      <h2>Restaurants</h2>
      <hr/>
      <section className="restaurants-grid">
        {restaurants.map((restaurant) => (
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