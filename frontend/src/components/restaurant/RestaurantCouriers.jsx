import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import restaurantService from '../services/restaurantService';
import './RestaurantCouriers.css';

const RestaurantCouriers = () => {
  const navigate = useNavigate();
  const [user] = useState(JSON.parse(localStorage.getItem('user')) || {});
  const [couriers, setCouriers] = useState([]);
  const [courierId, setCourierId] = useState('');

  useEffect(() => {
    if (!user || !user.id) {
      navigate('/login');
      return;
    }

    fetchCouriers();
  }, [user, navigate]);

  const fetchCouriers = () => {
    restaurantService.getRegisteredCouriers(user.id)
      .then(res => setCouriers(res.data))
      .catch(err => console.error('Failed to fetch couriers:', err));
  };

  const handleRegisterCourier = () => {
    if (!courierId) return;
    restaurantService.registerCourier(user.id, courierId)
      .then(() => {
        setCourierId('');
        fetchCouriers();
      })
      .catch(err => console.error('Failed to register courier:', err));
  };

  const handleUnregisterCourier = (id) => {
    restaurantService.unregisterCourier(user.id, id)
      .then(() => fetchCouriers())
      .catch(err => console.error('Failed to unregister courier:', err));
  };

  return (
    <div className="restaurant-couriers-page">
      <h2>Registered Couriers</h2>

      <button onClick={() => navigate('/restaurant')}>Back to Profile</button>

      <div className="register-courier">
        <input
          type="number"
          placeholder="Courier ID"
          value={courierId}
          onChange={(e) => setCourierId(e.target.value)}
        />
        <button onClick={handleRegisterCourier}>Register Courier</button>
      </div>

      <ul>
        {couriers.length === 0 ? (
          <li>No couriers registered.</li>
        ) : (
          couriers.map(courier => (
            <li key={courier.id}>
              {courier.name || courier.username || `Courier #${courier.id}`} &nbsp;
              <button onClick={() => handleUnregisterCourier(courier.id)}>Unregister</button>
            </li>
          ))
        )}
      </ul>
    </div>
  );
};

export default RestaurantCouriers;
