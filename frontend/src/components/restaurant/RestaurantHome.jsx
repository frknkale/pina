import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './RestaurantHome.css';

const RestaurantHome = () => {
  const navigate = useNavigate();
  const [user] = useState(JSON.parse(localStorage.getItem('user')) || {});

  const [restaurantInfo, setRestaurantInfo] = useState({
    name: user.nameAndSurname || 'Restaurant Name',
    contactInfo: user.phoneNumber || 'Contact Info',
    businessHours: '09:00 - 22:00',
    address: user.address || 'Address',
    deliveryRange: '5',
  });

  const [menuItems, setMenuItems] = useState([
    {
      id: 1,
      name: 'Meal Name',
      description: 'Description',
      category: 'Category',
      price: 0,
      available: true,
      imageUrl: ''
    }
  ]);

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
    const updatedUser = {
      ...user,
      nameAndSurname: restaurantInfo.name,
      phoneNumber: restaurantInfo.contactInfo,
      address: restaurantInfo.address
    };
    localStorage.setItem('user', JSON.stringify(updatedUser));
    alert('Profile changes saved successfully!');
  };

  const handleMenuChange = (itemId, field, value) => {
    setMenuItems(prev => prev.map(item => 
      item.id === itemId ? { ...item, [field]: value } : item
    ));
  };

  const addMenuItem = () => {
    const newId = menuItems.length > 0 
      ? Math.max(...menuItems.map(item => item.id)) + 1 
      : 1;
    
    const newMenuItem = {
      id: newId,
      name: '',
      description: '',
      category: '',
      price: 0,
      available: true,
      imageUrl: ''
    };
    
    setMenuItems([...menuItems, newMenuItem]);
  };

  const removeMenuItem = (itemId) => {
    setMenuItems(prev => prev.filter(item => item.id !== itemId));
  };

  const categories = [
    'Breakfast',
    'Main Course',
    'Appetizers',
    'Desserts',
    'Beverages'
  ];

  return (
    <div className="restaurant-home">
      <header className="restaurant-header fixed">
        <div className="logo">Pina</div>
        <div className="header-right">
          <input type="text" placeholder="Username" value={user.username} readOnly />
          <button className="track-orders">Track Orders</button>
          <div className="header-buttons">
            <button className="order-history">Order History</button>
            <button className="logout" onClick={handleLogout}>Log Out</button>
          </div>
        </div>
      </header>

      <main className="restaurant-content">
        <section className="restaurant-profile">
          <h2>Restaurant Profile</h2>
          <div className="profile-grid">
            <div className="profile-item">
              <div className="item-header">
                <h3>Restaurant Name</h3>
              </div>
              <input
                type="text"
                className="editable-input"
                value={restaurantInfo.name}
                onChange={(e) => handleInfoChange('name', e.target.value)}
                placeholder="Enter restaurant name"
              />
            </div>

            <div className="profile-item">
              <div className="item-header">
                <h3>Contact Info</h3>
              </div>
              <input
                type="text"
                className="editable-input"
                value={restaurantInfo.contactInfo}
                onChange={(e) => handleInfoChange('contactInfo', e.target.value)}
                placeholder="Enter contact info"
              />
            </div>

            <div className="profile-item">
              <div className="item-header">
                <h3>Business Hours</h3>
              </div>
              <input
                type="text"
                className="editable-input"
                value={restaurantInfo.businessHours}
                onChange={(e) => handleInfoChange('businessHours', e.target.value)}
                placeholder="Enter business hours"
              />
            </div>

            <div className="profile-item">
              <div className="item-header">
                <h3>Address</h3>
              </div>
              <input
                type="text"
                className="editable-input"
                value={restaurantInfo.address}
                onChange={(e) => handleInfoChange('address', e.target.value)}
                placeholder="Enter address"
              />
            </div>

            <div className="profile-item">
              <div className="item-header">
                <h3>Delivery Range</h3>
              </div>
              <div className="delivery-range-input">
                <input
                  type="number"
                  className="editable-input"
                  value={restaurantInfo.deliveryRange}
                  onChange={(e) => handleInfoChange('deliveryRange', e.target.value)}
                  placeholder="Enter delivery range"
                />
                <span className="unit">km</span>
              </div>
            </div>
          </div>
          <div className="profile-actions">
            <button className="apply-changes-button" onClick={handleApplyChanges}>
              Apply Changes
            </button>
          </div>
        </section>

        <section className="menu-section">
          <div className="menu-header">
            <h2>Menu Items</h2>
            <button className="add-menu-item-button" onClick={addMenuItem}>
              Add New Menu Item
            </button>
          </div>
          
          {menuItems.length === 0 ? (
            <div className="no-menu-items">
              No menu items yet. Click "Add New Menu Item" to create one.
            </div>
          ) : (
            menuItems.map((item) => (
              <div key={item.id} className="menu-item">
                <div className="menu-item-header">
                  <h3>Menu Item #{item.id}</h3>
                  <button 
                    className="remove-menu-item-button" 
                    onClick={() => removeMenuItem(item.id)}
                  >
                    Remove
                  </button>
                </div>
                
                <div className="menu-item-content">
                  <div className="menu-item-left">
                    <div>
                      <div className="section-label">Category</div>
                      <select 
                        value={item.category}
                        onChange={(e) => handleMenuChange(item.id, 'category', e.target.value)}
                        className="category-dropdown"
                      >
                        <option value="">Select Category</option>
                        {categories.map(cat => (
                          <option key={cat} value={cat}>{cat}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <div className="section-label">Meal Name</div>
                      <input
                        type="text"
                        placeholder="Enter meal name"
                        value={item.name}
                        onChange={(e) => handleMenuChange(item.id, 'name', e.target.value)}
                        className="meal-name-input"
                      />
                    </div>

                    <div>
                      <div className="section-label">Description</div>
                      <textarea
                        placeholder="Enter meal description"
                        value={item.description}
                        onChange={(e) => handleMenuChange(item.id, 'description', e.target.value)}
                        className="description-input"
                      />
                    </div>

                    <div>
                      <div className="section-label">Image URL</div>
                      <input
                        type="text"
                        placeholder="Enter image URL"
                        value={item.imageUrl}
                        onChange={(e) => handleMenuChange(item.id, 'imageUrl', e.target.value)}
                        className="image-url-input"
                      />
                    </div>
                  </div>

                  <div className="menu-item-right">
                    <div className="price-availability">
                      <div className="price-input">
                        <div className="section-label">Price</div>
                        <input 
                          type="number" 
                          value={item.price}
                          onChange={(e) => handleMenuChange(item.id, 'price', e.target.value)}
                        /> TL
                      </div>
                      <div className="availability">
                        <div className="section-label">Available</div>
                        <input 
                          type="checkbox" 
                          checked={item.available}
                          onChange={(e) => handleMenuChange(item.id, 'available', e.target.checked)}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </section>
      </main>
    </div>
  );
};

export default RestaurantHome; 