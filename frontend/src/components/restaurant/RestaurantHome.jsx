import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './RestaurantHome.css';
import RestaurantService from '../services/restaurantService';
import OrderService from '../services/orderService';
import CourierService from '../services/courierService';

const RestaurantHome = ({ onLogout }) => {
  const [restaurant, setRestaurant] = useState(null);
  const [menuItems, setMenuItems] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [availableCouriers, setAvailableCouriers] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState('PENDING');
  const [selectedCourier, setSelectedCourier] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [menuItemData, setMenuItemData] = useState({
    name: '',
    description: '',
    price: 0,
    available: true,
    category: 'HAMBURGER',
    imageUrl: '',
    restaurantId: 2,  // Replace with the actual restaurant ID
  });
  const [editMode, setEditMode] = useState(false);
  const [editingItemId, setEditingItemId] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    const restaurantId = localStorage.getItem('userId');
    const accountType = localStorage.getItem('accountType');

    if (!restaurantId || accountType !== 'restaurant') {
      navigate('/login');
      return;
    }

    const fetchRestaurantData = async () => {
      try {
        const res = await RestaurantService.getRestaurant(restaurantId);
        setRestaurant(res.data);

        const menuRes = await RestaurantService.getRestaurantMenu(restaurantId);
        setMenuItems(menuRes.data);

        const orderRes = await OrderService.getOrdersByRestaurant(restaurantId);
        setOrders(orderRes.data);

        const couriersRes = await CourierService.getAllCouriers();
        setAvailableCouriers(couriersRes.data);
      } catch (err) {
        console.error('Error fetching restaurant data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchRestaurantData();
  }, [navigate]);

  const updateOrderStatus = async (orderId, newStatus) => {
    try {
      await OrderService.updateOrderStatus(orderId, newStatus);
      setOrders((prevOrders) =>
          prevOrders.map((order) =>
              order.id === orderId ? { ...order, orderStatus: newStatus } : order
          )
      );
    } catch (err) {
      console.error('Failed to update order status:', err);
    }
  };

  const assignCourierToOrder = async (orderId, courierId) => {
    try {
      await OrderService.assignCourier(orderId, courierId);
      setOrders((prevOrders) =>
          prevOrders.map((order) =>
              order.id === orderId ? { ...order, courierId } : order
          )
      );
    } catch (err) {
      console.error('Failed to assign courier:', err);
    }
  };
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setMenuItemData(prevState => ({
      ...prevState,
      [name]: value,
    }));
  };

  const refreshMenu = async () => {
    const menuRes = await RestaurantService.getRestaurantMenu(restaurant.id);
    setMenuItems(menuRes.data);
  };

  const handleDeleteMenuItem = async (itemId) => {
    if (!window.confirm('Are you sure you want to delete this menu item?')) return;
    try {
      await RestaurantService.deleteMenuItem(restaurant.id, itemId);
      setMenuItems(menuItems.filter(item => item.id !== itemId));
    } catch (err) {
      console.error('Error deleting menu item:', err);
    }
  };

  const handleEditMenuItem = (item) => {
    setMenuItemData({
      name: item.name,
      description: item.description,
      price: item.price,
      available: item.available,
      category: item.category,
      imageUrl: item.imageUrl,
      restaurantId: restaurant.id,
    });
    setEditingItemId(item.id);
    setEditMode(true);
    setShowModal(true);
  };

  const handleSubmit = async () => {
    try {
      if (editMode && editingItemId) {
        await RestaurantService.updateMenuItem(restaurant.id, editingItemId, menuItemData);
        alert('Menu item updated successfully');
      } else {
        await RestaurantService.addMenuItem(restaurant.id, menuItemData);
        alert('Menu item added successfully');
      }
      setShowModal(false);
      setEditMode(false);
      setEditingItemId(null);
      await refreshMenu();
    } catch (err) {
      console.error('Error adding/updating menu item:', err);
    }
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditMode(false);
    setEditingItemId(null);
    setMenuItemData({
      name: '',
      description: '',
      price: 0,
      available: true,
      category: 'HAMBURGER',
      imageUrl: '',
      restaurantId: restaurant?.id,
    });
  };

  const closeModal = () => setSelectedOrder(null);

  return (
      <div className="restaurant-home">
        <header className="restaurant-header">
          <div className="header-left">
            <h1>{restaurant?.name}</h1>
            <span className="account-type">Restaurant</span>
          </div>
          <div className="header-right">
            {restaurant ? (
                <span className="username">Welcome, {restaurant.username}</span>
            ) : (
                <span className="username">Loading...</span>
            )}
            <button className="logout-button" onClick={onLogout}>
              Logout
            </button>
          </div>
        </header>

        <div className="main-content">
          <div className="content-header">
            <h2>Menu & Orders</h2>
            <button
              className="create-menu-item-button"
              onClick={() => {
                setShowModal(true);
                setEditMode(false);
                setEditingItemId(null);
                setMenuItemData({
                  name: '',
                  description: '',
                  price: 0,
                  available: true,
                  category: 'HAMBURGER',
                  imageUrl: '',
                  restaurantId: restaurant?.id,
                });
              }}
            >
              Create New Menu Item
            </button>
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <h3>Menu Items</h3>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {menuItems.map(item => (
                <li key={item.id} style={{
                  border: '1px solid #eee',
                  borderRadius: 6,
                  marginBottom: 10,
                  padding: 10,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between'
                }}>
                  <div>
                    <strong>{item.name}</strong> - {item.price} TL
                    <span style={{ marginLeft: 10, color: '#888' }}>{item.category}</span>
                    <span style={{ marginLeft: 10, color: item.available ? 'green' : 'red' }}>
                      {item.available ? 'Available' : 'Unavailable'}
                    </span>
                  </div>
                  
                  <div>
                    <button
                      style={{ marginRight: 8 }}
                      onClick={() => handleEditMenuItem(item)}
                    >
                      Update
                    </button>
                    <button
                      style={{ background: '#ff4444', color: 'white' }}
                      onClick={() => handleDeleteMenuItem(item.id)}
                    >
                      Delete
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="orders-section">
            <div className="order-column">
              <h3>Pending Orders</h3>
              {orders.filter(order => order.orderStatus === 'PENDING').map(order => (
                  <div className="order-card" key={order.id}>
                    <div onClick={() => setSelectedOrder(order)}>
                      <h3>Order #{order.id}</h3>
                      <p><strong>Customer:</strong> {order.customerName}</p>
                      <p><strong>Status:</strong> {order.orderStatus}</p>
                    </div>
                    <button onClick={() => updateOrderStatus(order.id, 'BEING_PREPARED')}>Start Preparation</button>
                    <button onClick={() => updateOrderStatus(order.id, 'CANCELLED')} className="cancel-btn">Cancel</button>
                  </div>
              ))}
            </div>

            <div className="order-column">
              <h3>Active Orders</h3>
              {orders.filter(order => order.orderStatus === 'BEING_PREPARED').map(order => (
                  <div className="order-card" key={order.id}>
                    <div onClick={() => setSelectedOrder(order)}>
                      <h3>Order #{order.id}</h3>
                      <p><strong>Customer:</strong> {order.customerName}</p>
                      <p><strong>Status:</strong> {order.orderStatus}</p>
                    </div>
                    <button onClick={() => updateOrderStatus(order.id, 'READY_FOR_PICKUP')}>Ready for Pickup</button>
                  </div>
              ))}
            </div>

            <div className="order-column">
              <h3>Completed Orders</h3>
              {orders.filter(order => order.orderStatus === 'READY_FOR_PICKUP').map(order => (
                  <div className="order-card" key={order.id}>
                    <div onClick={() => setSelectedOrder(order)}>
                      <h3>Order #{order.id}</h3>
                      <p><strong>Customer:</strong> {order.customerName}</p>
                      <p><strong>Status:</strong> {order.orderStatus}</p>
                    </div>
                    <select onChange={(e) => setSelectedCourier(e.target.value)}>
                      <option value="">Assign Courier</option>
                      {availableCouriers.map(courier => (
                          <option key={courier.id} value={courier.id}>
                            {courier.username}
                          </option>
                      ))}
                    </select>
                    <button onClick={() => assignCourierToOrder(order.id, selectedCourier)}>Assign Courier</button>
                  </div>
              ))}
            </div>
          </div>

          {selectedOrder && (
              <div className="modal-overlay" onClick={closeModal}>
                <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                  <h2>Order Details - #{selectedOrder.id}</h2>
                  <p><strong>Customer:</strong> {selectedOrder.customerName}</p>
                  <p><strong>Status:</strong> {selectedOrder.orderStatus}</p>
                  <button onClick={closeModal}>Close</button>
                </div>
              </div>
          )}
        </div>

        {showModal && (
          <div className="modal-overlay" onClick={handleCloseModal}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
              <h2>{editMode ? 'Update Menu Item' : 'Create New Menu Item'}</h2>
              <form>
                <div>
                  <label>Item Name</label>
                  <input
                    type="text"
                    name="name"
                    value={menuItemData.name}
                    onChange={handleInputChange}
                  />
                </div>
                <div>
                  <label>Description</label>
                  <input
                    type="text"
                    name="description"
                    value={menuItemData.description}
                    onChange={handleInputChange}
                  />
                </div>
                <div>
                  <label>Price</label>
                  <input
                    type="number"
                    name="price"
                    value={menuItemData.price}
                    onChange={handleInputChange}
                  />
                </div>
                <div>
                  <label>Category</label>
                  <select
                    name="category"
                    value={menuItemData.category}
                    onChange={handleInputChange}
                  >
                    <option value="HAMBURGER">Hamburger</option>
                    <option value="PIZZA">Pizza</option>
                    <option value="PASTA">Pasta</option>
                    {/* Add other categories here */}
                  </select>
                </div>
                <div>
                  <label>Image URL</label>
                  <input
                    type="text"
                    name="imageUrl"
                    value={menuItemData.imageUrl}
                    onChange={handleInputChange}
                  />
                </div>
                <div>
                  <label>Available</label>
                  <input
                    type="checkbox"
                    name="available"
                    checked={menuItemData.available}
                    onChange={() =>
                      setMenuItemData(prevState => ({
                        ...prevState,
                        available: !prevState.available,
                      }))
                    }
                  />
                </div>
                <div>
                  <button type="button" onClick={handleSubmit}>
                    {editMode ? 'Update' : 'Add'} Menu Item
                  </button>
                  <button type="button" onClick={handleCloseModal}>
                    Close
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
  );
};

export default RestaurantHome;
