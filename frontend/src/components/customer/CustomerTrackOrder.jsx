import React, { useState, useEffect } from 'react';
import OrderService from '../services/orderService';
import CustomerService from '../services/customerService';
import RestaurantService from '../services/restaurantService';
import styles from './CustomerTrackOrder.module.css';

const CustomerTrackOrder = () => {
  const [orders, setOrders] = useState([]);
  const [customer, setCustomer] = useState({});
  const [restaurantRatings, setRestaurantRatings] = useState({});
  const [selectedRatings, setSelectedRatings] = useState({});
  const [submittedRatings, setSubmittedRatings] = useState({});

  const fetchCustomerAndOrders = () => {
    const customerId = localStorage.getItem('customerid');
    if (!customerId) return;

    CustomerService.getCustomer(customerId)
      .then(res => {
        const customerData = res.data;
        setCustomer(customerData);
        return OrderService.getOrdersByCustomer(customerData.id);
      })
      .then(res => {
        const ordersData = res.data;
        setOrders(ordersData);

        const restaurantIds = [...new Set(ordersData.map(order => order.restaurantId))];
        return Promise.all(restaurantIds.map(id => RestaurantService.getRestaurant(id)));
      })
      .then(responses => {
        const ratingsMap = {};
        responses.forEach(res => {
          ratingsMap[res.data.id] = res.data.rating;
        });
        setRestaurantRatings(ratingsMap);
      })
      .catch(error => {
        console.error("Error loading data:", error);
      });
  };

  useEffect(() => {
    fetchCustomerAndOrders();
  }, []);

  const handleStarClick = (orderId, rating) => {
    setSelectedRatings(prev => ({
      ...prev,
      [orderId]: rating
    }));
  };

  const handleSubmitRating = async (orderId, restaurantId) => {
    const rating = selectedRatings[orderId];
    try {
     

      await RestaurantService.setRestaurantRating(restaurantId, rating);

      setSubmittedRatings(prev => ({
        ...prev,
        [orderId]: true
      }));

      fetchCustomerAndOrders();

      alert("Rating submitted successfully.");
    } catch (err) {
      console.error("Error submitting rating:", err);
      alert("Failed to submit rating.");
    }
  };

  const renderStars = (orderId, restaurantId, isDelivered) => {
    const currentRating = selectedRatings[orderId] || restaurantRatings[restaurantId] || 0;
    const isSubmitted = submittedRatings[orderId];

    return (
      <div>
        {[1, 2, 3, 4, 5].map(num => (
          <span
            key={num}
            onClick={() => isDelivered && !isSubmitted && handleStarClick(orderId, num)}
            style={{
              cursor: isDelivered && !isSubmitted ? 'pointer' : 'not-allowed',
              color: num <= currentRating ? 'gold' : 'gray',
              marginRight: 2
            }}
          >
            ★
          </span>
        ))}
        {isDelivered && (
          isSubmitted ? (
            <button disabled style={{ marginLeft: 10 }}>Submitted</button>
          ) : selectedRatings[orderId] ? (
            <button onClick={() => handleSubmitRating(orderId, restaurantId)} style={{ marginLeft: 10 }}>
              Submit Rating
            </button>
          ) : null
        )}
      </div>
    );
  };

  return (
    <div className={styles.trackOrder}>
      <header className={styles.header}>
        <div className={styles.headerLeft}>
          <h1>Pina</h1>
          <div className={styles.accountInfoContainer}>
            <span className={styles.firstname}>{customer.firstName}</span>
            <span className={styles.accountType}>{customer.accountType}</span>
          </div>
        </div>
        <div className={styles.headerCenter}>
          <h3>Track Order</h3>
        </div>
      </header>

      <div className={styles.orderHistorySection}>
        <h3>Order History</h3>
        <hr />
        {orders.length > 0 ? (
          <table className={styles.orderTable}>
            <thead>
              <tr>
                <th>Index</th>
                <th>Restaurant Name</th>
                <th>Order Time</th>
                <th>Status</th>
                <th>Total Amount</th>
                <th>Delivery Address</th>
                <th>Rate Restaurant</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order, index) => {
                const isDelivered = order.orderStatus === 'DELIVERED';
                return (
                  <tr key={order.id}>
                    <td>{index + 1}</td>
                    <td>{order.restaurantName}</td>
                    <td>{new Date(order.orderTime).toLocaleString()}</td>
                    <td>{order.orderStatus}</td>
                    <td>{order.totalAmount}</td>
                    <td>{order.deliveryAddress}</td>
                    <td>
                      {renderStars(order.id, order.restaurantId, isDelivered)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        ) : (
          <p>No orders found.</p>
        )}
      </div>
    </div>
  );
};

export default CustomerTrackOrder;
