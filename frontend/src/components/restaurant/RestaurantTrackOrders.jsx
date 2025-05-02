import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import orderService from '../services/orderService';
import restaurantService from '../services/restaurantService';
import courierService from '../services/courierService';
import './RestaurantHome.css';

const RestaurantTrackOrders = () => {
  const navigate = useNavigate();
  const [user] = useState(JSON.parse(localStorage.getItem('user')) || {});
  const [orders, setOrders] = useState([]);
  const [couriers, setCouriers] = useState([]);
  const [selectedOrderId, setSelectedOrderId] = useState('');
  const [selectedCourierId, setSelectedCourierId] = useState('');

  useEffect(() => {
    if (!user?.id) {
      navigate('/login');
      return;
    }

    orderService.getOrdersByRestaurant(user.id)
      .then(res => setOrders(res.data))
      .catch(err => console.error('Failed to fetch orders:', err));

    courierService.getAllCouriers()
      .then(res => setCouriers(res.data))
      .catch(err => console.error('Failed to fetch couriers:', err));
  }, [user, navigate]);

  const updateOrderStatus = (orderId, status) => {
    orderService.updateOrderStatus(orderId, status)
      .then(() => {
        setOrders(prev => prev.map(order => order.id === orderId ? { ...order, orderStatus: status } : order));
      })
      .catch(err => console.error('Failed to update order status:', err));
  };

  const handleAssignCourier = () => {
    if (!selectedOrderId || !selectedCourierId) return;
    orderService.assignCourier(selectedOrderId, selectedCourierId)
      .then(() => {
        courierService.setAvailability(selectedCourierId, false);
        updateOrderStatus(selectedOrderId, 'PICKED_UP');
        setSelectedOrderId('');
        setSelectedCourierId('');
      })
      .catch(err => console.error('Failed to assign courier:', err));
  };

  const filteredOrders = orders.filter(o => o.orderStatus !== 'DELIVERED' && o.orderStatus !== 'CANCELLED');
  const readyOrders = filteredOrders.filter(o => o.orderStatus === 'READY_FOR_PICKUP');
  const availableCouriers = couriers.filter(c => c.available);

  return (
    <div className="restaurant-track-orders">
      <h2>Track Orders</h2>

      {filteredOrders.length === 0 ? (
        <p>No active orders.</p>
      ) : (
        <div className="orders-section">
          {filteredOrders.map(order => (
            <div key={order.id} className="order-card">
              <p><strong>ID:</strong> {order.id}</p>
              <p><strong>Status:</strong> {order.orderStatus}</p>
              <p><strong>Total:</strong> {order.totalAmount} ₺</p>
              <p><strong>Address:</strong> {order.deliveryAddress}</p>
              <p><strong>Courier:</strong> {order.courierId || 'Unassigned'}</p>
              ...
            </div>
          ))}
        </div>
      )}

      <div className="assign-section">
        <h3>Assign Courier to Ready Orders</h3>
        <div className="assign-controls">
          <select value={selectedOrderId} onChange={e => setSelectedOrderId(e.target.value)}>
            <option value="">Select READY_FOR_PICKUP Order</option>
            {readyOrders.map(order => (
              <option key={order.id} value={order.id}>Order #{order.id}</option>
            ))}
          </select>

          <select value={selectedCourierId} onChange={e => setSelectedCourierId(e.target.value)}>
            <option value="">Select Courier</option>
            {availableCouriers.map(courier => (
              <option key={courier.id} value={courier.id}>{courier.name || courier.email}</option>
            ))}
          </select>

          <button onClick={handleAssignCourier}>Assign</button>
        </div>
      </div>

      <button onClick={() => navigate('/restaurant')}>Back to Profile</button>
    </div>
  );
};

export default RestaurantTrackOrders;
