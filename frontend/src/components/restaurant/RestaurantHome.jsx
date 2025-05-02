import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import RestaurantService from '../services/restaurantService';
import OrderService from '../services/orderService'; 
import './RestaurantHome.css';

const RestaurantHome = () => {
  const navigate = useNavigate();
  const [user] = useState(JSON.parse(localStorage.getItem('user')) || {});
  const userId = user.id || localStorage.getItem('userId');

  const [restaurantInfo, setRestaurantInfo] = useState({
    name: user.nameAndSurname || 'Restaurant Name',
    contactInfo: user.phoneNumber || 'Contact Info',
    businessHours: '09:00 - 22:00',
    address: user.address || 'Address',
    deliveryRange: '5',
  });

  const [menuItems, setMenuItems] = useState([]);

  useEffect(() => {
    RestaurantService.getRestaurantMenu(userId)
      .then((res) => setMenuItems(res.data))
      .catch((err) => console.error('Failed to fetch menu:', err));
  }, [userId]);

  const [orders, setOrders] = useState([]);

  useEffect(() => {
    if (userId) {
      OrderService.getOrdersByRestaurant(userId)
        .then(res => setOrders(res.data))
        .catch(err => console.error('Failed to fetch orders:', err));
    }
  }, [userId]);


  const categories = ['Pizza', 'Hamburger'];


  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  

  const handleInfoChange = (field, value) => {
    setRestaurantInfo((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleApplyChanges = async () => {
    const updatedRestaurant = {
      ...user,
      name: restaurantInfo.name,
      phoneNumber: restaurantInfo.contactInfo,
      address: restaurantInfo.address,
      businessHours: restaurantInfo.businessHours,
      deliveryRange: restaurantInfo.deliveryRange,
      email: user.email,
      username: user.username,
      active: user.active,
      type: user.type,
      approved: user.approved,
      rating: user.rating,
      cuisineType: user.cuisineType
    };
  
    try {
      await RestaurantService.updateRestaurant(userId, updatedRestaurant);
      localStorage.setItem('user', JSON.stringify(updatedRestaurant));
      alert('Profile updated successfully!');
    } catch (err) {
      console.error('Failed to update restaurant profile:', err);
      alert('Failed to update profile');
    }
  };
  

  const handleMenuChange = (itemId, field, value) => {
    setMenuItems((prev) =>
      prev.map((item) =>
        item.tempId === itemId || item.id === itemId ? { ...item, [field]: value } : item
      )
    );
  };

  const handleStatusChange = (orderId, newStatus) => {
    OrderService.updateOrderStatus(orderId, newStatus)
      .then(() => {
        alert('Order status updated!');
        return OrderService.getOrdersByRestaurant(userId);
      })
      .then(res => setOrders(res.data))
      .catch(err => {
        console.error('Failed to update status:', err);
        alert('Could not update order status.');
      });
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
      isNew: true,
    };
    setMenuItems((prev) => [...prev, newMenuItem]);
  };

  const saveMenuItem = (item) => {
    const payload = {
      name: item.name || '',
      description: item.description || '',
      price: Number(item.price) || 0,
      available: item.available ?? true,
      imageUrl: item.imageUrl || '',
      category: (item.category || '').toUpperCase(),
      restaurantId: parseInt(userId),
    };

    if (item.isNew) {
      RestaurantService.addMenuItem(userId, payload)
        .then(() => RestaurantService.getRestaurantMenu(userId))
        .then((res) => setMenuItems(res.data))
        .catch((err) => {
          console.error('Failed to add menu item:', err.response?.data || err.message);
          alert('Failed to add menu item.');
        });
    } else {
      RestaurantService.updateMenuItem(userId, item.id, payload)
        .then(() => {
          alert('Menu item updated successfully!');
        })
        .catch((err) => {
          console.error('Failed to update menu item:', err.response?.data || err.message);
          alert('Failed to update menu item.');
        });
    }
  };

  const removeMenuItem = (itemId) => {
    const item = menuItems.find((i) => i.id === itemId || i.tempId === itemId);
    if (item.isNew) {
      setMenuItems((prev) => prev.filter((i) => i.tempId !== itemId));
    } else {
      RestaurantService.deleteMenuItem(userId, itemId)
        .then(() => {
          setMenuItems((prev) => prev.filter((i) => i.id !== itemId));
        })
        .catch((err) => {
          console.error('Failed to delete menu item:', err);
        });
    }
  };

  return (
    <div className="restaurant-home">
      <header className="restaurant-header fixed">
        <div className="logo">Pina</div>
        <div className="header-right">
          <input type="text" placeholder="Username" value={user.username} readOnly />
          <div className="header-buttons">
            <button className="logout" onClick={handleLogout}>Log Out</button>
          </div>
        </div>
      </header>

      <main className="restaurant-content">
        <section className="restaurant-profile">
          <h2>Restaurant Profile</h2>
          <div className="profile-grid">
            {[{ label: 'Restaurant Name', field: 'name' }, { label: 'Contact Info', field: 'contactInfo' }, { label: 'Business Hours', field: 'businessHours' }, { label: 'Address', field: 'address' }].map(({ label, field }) => (
              <div className="profile-item" key={field}>
                <div className="item-header">
                  <h3>{label}</h3>
                </div>
                <input type="text" className="editable-input" value={restaurantInfo[field]} onChange={(e) => handleInfoChange(field, e.target.value)} placeholder={`Enter ${label.toLowerCase()}`} />
              </div>
            ))}
            <div className="profile-item">
              <div className="item-header">
                <h3>Delivery Range</h3>
              </div>
              <div className="delivery-range-input">
                <input type="number" className="editable-input" value={restaurantInfo.deliveryRange} onChange={(e) => handleInfoChange('deliveryRange', e.target.value)} placeholder="Enter delivery range" />
                <span className="unit">km</span>
              </div>
            </div>
          </div>
          <div className="profile-actions">
            <button className="apply-changes-button" onClick={handleApplyChanges}>Apply Changes</button>
          </div>
        </section>

        <section className="menu-section">
          <div className="menu-header">
            <h2>Menu Items</h2>
            <button className="add-menu-item-button" onClick={addMenuItem}>Add New Menu Item</button>
          </div>

          {menuItems.length === 0 ? (
            <div className="no-menu-items">No menu items yet. Click "Add New Menu Item" to create one.</div>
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
                        <select value={item.category} onChange={(e) => handleMenuChange(id, 'category', e.target.value)} className="category-dropdown">
                          <option value="">Select Category</option>
                          {categories.map((cat) => (
                            <option key={cat} value={cat}>{cat}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <div className="section-label">Meal Name</div>
                        <input type="text" placeholder="Enter meal name" value={item.name} onChange={(e) => handleMenuChange(id, 'name', e.target.value)} className="meal-name-input" />
                      </div>
                      <div>
                        <div className="section-label">Description</div>
                        <textarea placeholder="Enter meal description" value={item.description} onChange={(e) => handleMenuChange(id, 'description', e.target.value)} className="description-input" />
                      </div>
                      <div>
                        <div className="section-label">Image URL</div>
                        <input type="text" placeholder="Enter image URL" value={item.imageUrl} onChange={(e) => handleMenuChange(id, 'imageUrl', e.target.value)} className="image-url-input" />
                      </div>
                    </div>
                    <div className="menu-item-right">
                      <div className="price-availability">
                        <div className="price-input">
                          <div className="section-label">Price</div>
                          <input type="number" value={item.price} onChange={(e) => handleMenuChange(id, 'price', e.target.value)} /> TL
                        </div>
                        <div className="availability">
                          <div className="section-label">Available</div>
                          <input type="checkbox" checked={item.available} onChange={(e) => handleMenuChange(id, 'available', e.target.checked)} />
                        </div>
                        <div className="menu-item-buttons">
                          <button className="save-menu-item-button" onClick={() => saveMenuItem(item)}>{item.isNew ? 'Save' : 'Update'}</button>
                          <button className="remove-menu-item-button" onClick={() => removeMenuItem(id)}>Remove</button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </section>
        <section className="orders-section">
          <div className="orders-header">
            <h2>Incoming Orders</h2>
          </div>

          {orders.length === 0 ? (
            <p>No orders yet.</p>
          ) : (
            <div className="order-list">
              {orders.map(order => (
                <div key={order.id} className="order-card">
                  <div><strong>Order ID:</strong> {order.id}</div>
                  <div><strong>Customer:</strong> {order.customerId}</div>
                  <div><strong>Address:</strong> {order.deliveryAddress}</div>
                  <div><strong>Status:</strong> {order.orderStatus}</div>

                  <select
                    value={order.orderStatus}
                    onChange={(e) => handleStatusChange(order.id, e.target.value)}
                  >
                    {['PENDING', 'PREPARING', 'READY_FOR_PICKUP', 'PICKED_UP', 'DELIVERED', 'CANCELLED'].map(status => (
                      <option key={status} value={status}>{status}</option>
                    ))}
                  </select>
                </div>
              ))}
            </div>
          )}
        </section>

        
      </main>
    </div>
  );
};

export default RestaurantHome;
