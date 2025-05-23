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
    restaurantId: 2,
  });

  const [imageFile, setImageFile] = useState(null);

  const [showImageUpload, setShowImageUpload] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);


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


  const handleImageSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };


  const handleImageUpload = async () => {
    if (!selectedImage || !restaurant) return;

    try {
      const formData = new FormData();
      formData.append('restaurant', new Blob([JSON.stringify({
        ...restaurant,
        id: restaurant.id
      })], { type: 'application/json' }));
      formData.append('image', selectedImage);

      await RestaurantService.updateRestaurantWithImage(restaurant.id, formData);
      alert('Image uploaded successfully!');
      setShowImageUpload(false);
      // Refresh restaurant data
      const res = await RestaurantService.getRestaurant(restaurant.id);
      setRestaurant(res.data);
    } catch (err) {
      console.error('Error uploading image:', err);
      alert('Failed to upload image');
    }
  };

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

  const handleSubmit = async () => {
    try {
      const formData = new FormData();
      formData.append('menuItem', new Blob([JSON.stringify({
        name: menuItemData.name,
        description: menuItemData.description,
        price: menuItemData.price,
        available: menuItemData.available,
        category: menuItemData.category,
        imageUrl: menuItemData.imageUrl,
        restaurantId: restaurant.id
      })], { type: 'application/json' }));

      if (imageFile) {
        formData.append('image', imageFile);
      }

      await RestaurantService.addMenuItemWithImage(restaurant.id, formData);
      setShowModal(false);
      alert('Menu item added successfully');
    } catch (err) {
      console.error('Error adding menu item:', err);
    }
  };


  const closeModal = () => setSelectedOrder(null);

  return (
      <div className="restaurant-home">
        <header className="restaurant-header">
          <div className="header-left">
            <h1>{restaurant?.name}</h1>
            <span className="account-type">Restaurant</span>
            {/* Add restaurant image and upload button */}
            <div style={{ marginLeft: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              {restaurant?.imageDataBase64 && (
                  <img
                      src={`data:image/jpeg;base64,${restaurant.imageDataBase64}`}
                      alt="Restaurant"
                      style={{ width: '50px', height: '50px', borderRadius: '50%', objectFit: 'cover' }}
                  />
              )}
              <button
                  onClick={() => setShowImageUpload(true)}
                  style={{
                    padding: '5px 10px',
                    backgroundColor: '#32CD32',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer'
                  }}
              >
                {restaurant?.imageDataBase64 ? 'Change Image' : 'Upload Image'}
              </button>
            </div>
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
            <button className="create-menu-item-button" onClick={() => setShowModal(true)}>
              Create New Menu Item
            </button>

            {showModal && (
                <div className="modal-overlay" onClick={() => setShowModal(false)}>
                  <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                    <h2>Create New Menu Item</h2>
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
                        <label>Upload Image</label>
                        <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => setImageFile(e.target.files[0])}
                        />
                      </div>

                      <div>
                        <label>Available</label>
                        <input
                            type="checkbox"
                            name="available"
                            checked={menuItemData.available}
                            onChange={() => setMenuItemData(prevState => ({
                              ...prevState,
                              available: !prevState.available,
                            }))}
                        />
                      </div>
                      <div>
                        <button type="button" onClick={handleSubmit}>
                          Add Menu Item
                        </button>
                        <button type="button" onClick={() => setShowModal(false)}>
                          Close
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
            )}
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

        {showImageUpload && (
            <div className="modal-overlay" onClick={() => setShowImageUpload(false)}>
              <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <h2>Upload Restaurant Image</h2>
                <div>
                  <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageSelect}
                  />
                </div>
                {imagePreview && (
                    <div style={{ margin: '20px 0' }}>
                      <img
                          src={imagePreview}
                          alt="Preview"
                          style={{ maxWidth: '300px', maxHeight: '300px' }}
                      />
                    </div>
                )}
                <div>
                  <button
                      type="button"
                      onClick={handleImageUpload}
                      disabled={!selectedImage}
                  >
                    Upload
                  </button>
                  <button
                      type="button"
                      onClick={() => {
                        setShowImageUpload(false);
                        setSelectedImage(null);
                        setImagePreview(null);
                      }}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
        )}

      </div>
  );
};

export default RestaurantHome;
