import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import restaurantService from '../services/restaurantService';
import './RestaurantMenu.css';

const RestaurantMenu = () => {
  const navigate = useNavigate();
  const [user] = useState(JSON.parse(localStorage.getItem('user')) || {});
  const [menuItems, setMenuItems] = useState([]);
  const [restaurantInfo, setRestaurantInfo] = useState({});

  useEffect(() => {
    if (!user || !user.id) {
      navigate('/login');
      return;
    }

    restaurantService.getRestaurant(user.id)
      .then(res => setRestaurantInfo(res.data))
      .catch(err => console.error('Failed to fetch restaurant info:', err));

    restaurantService.getRestaurantMenu(user.id)
      .then(res => setMenuItems(res.data))
      .catch(err => console.error('Failed to fetch menu:', err));
  }, [user, navigate]);

  const handleMenuChange = (itemId, field, value) => {
    setMenuItems(prev => prev.map(item =>
      item.tempId === itemId || item.id === itemId ? { ...item, [field]: value } : item
    ));
  };

  const addMenuItem = () => {
    const tempId = Date.now();
    const newMenuItem = {
      tempId,
      name: '',
      description: '',
      category: '',
      price: 0,
      available: true,
      imageUrl: '',
      isNew: true
    };
    setMenuItems(prev => [...prev, newMenuItem]);
  };

  const saveMenuItem = (item) => {
    const payload = {
      name: item.name || '',
      description: item.description || '',
      price: Number(item.price) || 0,
      available: item.available ?? true,
      imageUrl: item.imageUrl || '',
      category: (item.category || '').toUpperCase(),
      restaurantId: user.id
    };

    if (item.isNew) {
      restaurantService.addMenuItem(user.id, payload)
        .then(() => restaurantService.getRestaurantMenu(user.id))
        .then(res => setMenuItems(res.data))
        .catch(err => {
          console.error('Failed to add menu item:', err.response?.data || err.message);
          alert('Failed to add menu item.');
        });
    } else {
      restaurantService.updateMenuItem(user.id, item.id, payload)
        .then(() => {
          alert('Menu item updated successfully!');
        })
        .catch(err => {
          console.error('Failed to update menu item:', err.response?.data || err.message);
          alert('Failed to update menu item.');
        });
    }
  };

  const removeMenuItem = (itemId) => {
    const item = menuItems.find(i => i.id === itemId || i.tempId === itemId);
    if (item.isNew) {
      setMenuItems(prev => prev.filter(i => i.tempId !== itemId));
    } else {
      restaurantService.deleteMenuItem(user.id, itemId)
        .then(() => {
          setMenuItems(prev => prev.filter(item => item.id !== itemId));
        })
        .catch(err => {
          console.error('Failed to delete menu item:', err);
        });
    }
  };

  const categories = [
    'Pizza',
    'Hamburger'
  ];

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
            <button className="go-to-menu-button" onClick={() => navigate('/restaurant')}>
              Back to Profile
            </button>
            <button className="logout" onClick={() => {
              localStorage.removeItem('user');
              navigate('/login');
            }}>Log Out</button>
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
            menuItems.map((item) => {
              const id = item.id || item.tempId;
              return (
                <div key={id} className="menu-item">
                  <div className="menu-item-header">
                    <div className="menu-item-title">
                      <h3>{item.name || 'Unnamed Item'}</h3>
                      {item.imageUrl && <img src={item.imageUrl} alt={item.name} className="menu-item-image" />}
                    </div>
                  </div>

                  <div className="menu-item-content">
                    <div className="menu-item-left">
                      <div>
                        <div className="section-label">Category</div>
                        <select
                          value={item.category}
                          onChange={(e) => handleMenuChange(id, 'category', e.target.value)}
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
                          onChange={(e) => handleMenuChange(id, 'name', e.target.value)}
                          className="meal-name-input"
                        />
                      </div>

                      <div>
                        <div className="section-label">Description</div>
                        <textarea
                          placeholder="Enter meal description"
                          value={item.description}
                          onChange={(e) => handleMenuChange(id, 'description', e.target.value)}
                          className="description-input"
                        />
                      </div>

                      <div>
                        <div className="section-label">Image URL</div>
                        <input
                          type="text"
                          placeholder="Enter image URL"
                          value={item.imageUrl}
                          onChange={(e) => handleMenuChange(id, 'imageUrl', e.target.value)}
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
                            onChange={(e) => handleMenuChange(id, 'price', e.target.value)}
                          /> TL
                        </div>
                        <div className="availability">
                          <div className="section-label">Available</div>
                          <input
                            type="checkbox"
                            checked={item.available}
                            onChange={(e) => handleMenuChange(id, 'available', e.target.checked)}
                          />
                        </div>
                        <div className="menu-item-buttons">
                          <button className="save-menu-item-button" onClick={() => saveMenuItem(item)}>
                            {item.isNew ? 'Save' : 'Update'}
                          </button>
                          <button className="remove-menu-item-button" onClick={() => removeMenuItem(id)}>
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </section>
      </main>
    </div>
  );
};

export default RestaurantMenu;
