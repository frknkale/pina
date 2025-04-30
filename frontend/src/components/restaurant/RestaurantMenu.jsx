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

  return (
    <div className="restaurant-menu-page">
      <div className="restaurant-menu-header">
        <div className="profile-summary-box">
          <h2>{restaurantInfo.name}</h2>
          <p><strong>Description:</strong> {restaurantInfo.description}</p>
          <p><strong>Working Hours:</strong> {restaurantInfo.businessHours}</p>
          <p><strong>Address:</strong> {restaurantInfo.address}</p>
          <p><strong>Delivery Range:</strong> {restaurantInfo.deliveryRange} km</p>
        </div>
      </div>

      <button onClick={() => navigate('/restaurant')}>Back to Profile</button>
      <button onClick={addMenuItem}>Add New Menu Item</button>

      {menuItems.length === 0 ? (
        <p>No menu items yet.</p>
      ) : (
        menuItems.map(item => {
          const id = item.id || item.tempId;
          return (
            <div key={id} className="menu-item">
              <input
                type="text"
                value={item.name}
                placeholder="Meal name"
                onChange={(e) => handleMenuChange(id, 'name', e.target.value)}
              />
              <input
                type="text"
                value={item.description}
                placeholder="Description"
                onChange={(e) => handleMenuChange(id, 'description', e.target.value)}
              />
              <input
                type="text"
                value={item.category}
                placeholder="Category"
                onChange={(e) => handleMenuChange(id, 'category', e.target.value)}
              />
              <input
                type="number"
                value={item.price}
                placeholder="Price"
                onChange={(e) => handleMenuChange(id, 'price', e.target.value)}
              />
              <label>
                <input
                  type="checkbox"
                  checked={item.available}
                  onChange={(e) => handleMenuChange(id, 'available', e.target.checked)}
                /> Available
              </label>
              <input
                type="text"
                value={item.imageUrl}
                placeholder="Image URL"
                onChange={(e) => handleMenuChange(id, 'imageUrl', e.target.value)}
              />
              <button onClick={() => saveMenuItem(item)}>
                {item.isNew ? 'Save' : 'Update'}
              </button>
              <button onClick={() => removeMenuItem(id)}>Delete</button>
            </div>
          );
        })
      )}
    </div>
  );
};

export default RestaurantMenu;
