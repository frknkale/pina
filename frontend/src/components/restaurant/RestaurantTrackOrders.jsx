import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import OrderService from '../services/orderService';
import restaurantService from '../services/restaurantService';
import './RestaurantHome.css';
import './RestaurantTrackOrders.css';

const RestaurantTrackOrders = () => {
  const navigate = useNavigate();
  const [user] = useState(JSON.parse(localStorage.getItem('user')) || {});
  const [orders, setOrders] = useState([]);
  const [couriers, setCouriers] = useState([]);
  const [restaurantInfo, setRestaurantInfo] = useState({});

  useEffect(() => {
    if (!user?.id) {
      navigate('/login');
      return;
    }

    OrderService.getOrdersByRestaurant(user.id)
      .then(res => {
        const activeOrders = res.data.filter(order => order.orderStatus !== 'DELIVERED');
        setOrders(activeOrders);
      })
      .catch(err => console.error('Failed to fetch orders:', err));

    restaurantService.getRegisteredCouriers(user.id)
      .then(res => setCouriers(Array.from(res.data)))
      .catch(err => console.error('Failed to fetch couriers:', err));

    restaurantService.getRestaurant(user.id)
      .then(res => setRestaurantInfo(res.data))
      .catch(err => console.error('Failed to fetch restaurant info:', err));
  }, [user, navigate]);

  const handleStatusChange = (orderId, status) => {
    OrderService.updateOrderStatus(orderId, status)
      .then(() => {
        setOrders(prev => prev.map(o => o.id === orderId ? { ...o, orderStatus: status } : o));
      })
      .catch(err => console.error('Failed to update order status:', err));
  };

  const handleCourierAssign = (orderId, courierId) => {
    OrderService.assignCourier(orderId, courierId)
      .then(() => {
        alert('Courier assigned successfully!');
      })
      .catch(err => console.error('Failed to assign courier:', err));
  };

  return (
    <div className="restaurant-track-orders">
      <div className="top-info">
        <h2>{restaurantInfo.name}</h2>
        <p><strong>Description:</strong> {restaurantInfo.description}</p>
        <p><strong>Working Hours:</strong> {restaurantInfo.businessHours}</p>
        <p><strong>Address:</strong> {restaurantInfo.address}</p>
        <p><strong>Delivery Range:</strong> {restaurantInfo.deliveryRange} km</p>
      </div>

      <button onClick={() => navigate('/restaurant')}>Back to Profile</button>

      <h3>Track Orders</h3>
      {orders.length === 0 ? (
        <p>No active orders.</p>
      ) : (
        orders.map(order => (
          <div key={order.id} className="order-card">
            <p><strong>ID:</strong> {order.id}</p>
            <p><strong>Status:</strong> {order.orderStatus}</p>
            <p><strong>Total:</strong> {order.totalAmount} ₺</p>
            <p><strong>Address:</strong> {order.deliveryAddress}</p>

            <label>
              Update Status:
              <select
                value={order.orderStatus}
                onChange={(e) => handleStatusChange(order.id, e.target.value)}
              >
                <option value="PENDING">PENDING</option>
                <option value="PREPARING">PREPARING</option>
                <option value="OUT_FOR_DELIVERY">OUT_FOR_DELIVERY</option>
                <option value="DELIVERED">DELIVERED</option>
              </select>
            </label>

            <label>
              Assign Courier:
              <select
                defaultValue=""
                onChange={(e) => handleCourierAssign(order.id, e.target.value)}
              >
                <option value="" disabled>Select Courier</option>
                {couriers.map(courier => (
                  <option key={courier.id} value={courier.id}>
                    {courier.name || courier.email || `Courier ${courier.id}`}
                  </option>
                ))}
              </select>
            </label>
          </div>
        ))
      )}
    </div>
  );
};

export default RestaurantTrackOrders;
