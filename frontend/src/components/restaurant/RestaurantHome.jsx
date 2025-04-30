import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import restaurantService from '../services/restaurantService';
import './RestaurantHome.css';

const RestaurantHome = () => {
  const navigate = useNavigate();
  const [user] = useState(JSON.parse(localStorage.getItem('user')) || {});
  const [restaurantInfo, setRestaurantInfo] = useState({});

  useEffect(() => {
    if (!user || !user.id) {
      navigate('/login');
      return;
    }

    restaurantService.getRestaurant(user.id)
      .then(res => {
        setRestaurantInfo(res.data);
      })
      .catch(err => {
        console.error('Failed to fetch restaurant info:', err);
      });
  }, [user, navigate]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  const handleInfoChange = (field, value) => {
    setRestaurantInfo(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleApplyChanges = () => {
    const {
      menuItems,
      ...safeRestaurantInfo
    } = restaurantInfo;

    const payload = {
      ...safeRestaurantInfo,
      id: user.id,
      username: user.username,
      email: user.email,
      active: true,
      approved: safeRestaurantInfo.approved ?? false,
      rating: safeRestaurantInfo.rating ?? 0,
      cuisineType: safeRestaurantInfo.cuisineType ?? 'HAMBURGER',
      password: '',
      description: safeRestaurantInfo.description || '',
      cuisineType: (safeRestaurantInfo.cuisineType || 'HAMBURGER').toUpperCase(),
      phoneNumber: safeRestaurantInfo.phoneNumber || '',
      businessHours: safeRestaurantInfo.businessHours || '',
      address: safeRestaurantInfo.address || '',
      deliveryRange: Number(safeRestaurantInfo.deliveryRange) || 0
    };

    console.log(JSON.stringify(payload, null, 2));

    restaurantService.updateRestaurant(user.id, payload)
      .then(() => {
        alert('Profile changes saved successfully!');
        setRestaurantInfo(prev => ({ ...prev, ...payload }));
      })
      .catch(err => {
        console.error('Failed to save changes:', err.response?.data || err.message);
        alert('Failed to save changes.');
      });
  };

  return (
    <div className="restaurant-home">
      <header className="restaurant-header fixed">
        <div className="logo">Pina</div>
        <div className="header-right">
          <input type="text" placeholder="Username" value={user.username} readOnly />
          <button className="track-orders" onClick={() => navigate('/restaurant/orders')}>
            Track Orders
          </button>

          <div className="header-buttons">
            <button className="order-history">Order History</button>
            <button className="logout" onClick={handleLogout}>Log Out</button>
          </div>
        </div>
      </header>

      <main className="restaurant-content">
        <div className="profile-summary-box">
          <h2>{restaurantInfo.name}</h2>
          <p><strong>Description:</strong> {restaurantInfo.description}</p>
          <p><strong>Working Hours:</strong> {restaurantInfo.businessHours}</p>
          <p><strong>Address:</strong> {restaurantInfo.address}</p>
          <p><strong>Delivery Range:</strong> {restaurantInfo.deliveryRange} km</p>
        </div>

        <section className="restaurant-profile">
          <h2>Restaurant Profile</h2>
          <div className="profile-grid">
            <div className="profile-item">
              <div className="item-header"><h3>Restaurant Name</h3></div>
              <input
                type="text"
                className="editable-input"
                value={restaurantInfo.name || ''}
                onChange={(e) => handleInfoChange('name', e.target.value)}
                placeholder="Enter restaurant name"
              />
            </div>
            <div className="profile-item">
              <div className="item-header"><h3>Phone Number</h3></div>
              <input
                type="text"
                className="editable-input"
                value={restaurantInfo.phoneNumber || ''}
                onChange={(e) => handleInfoChange('phoneNumber', e.target.value)}
                placeholder="Enter phone number"
              />
            </div>
            <div className="profile-item">
              <div className="item-header"><h3>Business Hours</h3></div>
              <input
                type="text"
                className="editable-input"
                value={restaurantInfo.businessHours || ''}
                onChange={(e) => handleInfoChange('businessHours', e.target.value)}
                placeholder="Enter business hours"
              />
            </div>
            <div className="profile-item">
              <div className="item-header"><h3>Address</h3></div>
              <input
                type="text"
                className="editable-input"
                value={restaurantInfo.address || ''}
                onChange={(e) => handleInfoChange('address', e.target.value)}
                placeholder="Enter address"
              />
            </div>
            <div className="profile-item">
              <div className="item-header"><h3>Delivery Range (km)</h3></div>
              <input
                type="number"
                className="editable-input"
                value={restaurantInfo.deliveryRange || 0}
                onChange={(e) => handleInfoChange('deliveryRange', e.target.value)}
                placeholder="Enter delivery range"
              />
            </div>
            <div className="profile-item">
              <div className="item-header"><h3>Description</h3></div>
              <input
                type="text"
                className="editable-input"
                value={restaurantInfo.description || ''}
                onChange={(e) => handleInfoChange('description', e.target.value)}
                placeholder="Enter description"
              />
            </div>
            <div className="profile-item">
              <div className="item-header"><h3>Cuisine Type</h3></div>
              <input
                type="text"
                className="editable-input"
                value={restaurantInfo.cuisineType || ''}
                onChange={(e) => handleInfoChange('cuisineType', e.target.value)}
                placeholder="Enter cuisine type"
              />
            </div>
          </div>
          <div className="profile-actions">
            <button className="apply-changes-button" onClick={handleApplyChanges}>
              Apply Changes
            </button>
            <button className="go-to-menu-button" onClick={() => navigate('/restaurant/menu')}>
              Go to Menu
            </button>
            <button onClick={() => navigate('/restaurant/couriers')}>
              Manage Couriers
            </button>
          </div>
        </section>
      </main>
    </div>
  );
};

export default RestaurantHome;
