import React, { useEffect, useState } from 'react';
import API from '../api_access/api';
import './AdminCouriers.css'; 

const AdminRestaurants = () => {
  const [restaurants, setRestaurants] = useState([]);

  useEffect(() => {
    API.get('/admin/restaurants')
      .then(res => setRestaurants(res.data))
      .catch(err => console.error('API error:', err));
  }, []);

  const toggleBanStatus = async (id, banned) => {
    try {
      const endpoint = banned ? `/admin/unban/${id}` : `/admin/ban/${id}`;
      await API.put(endpoint);
      const res = await API.get('/admin/restaurants');
      setRestaurants(res.data);
    } catch (err) {
      console.error('Ban toggle error:', err);
    }
  };

  return (
    <div className="courier-table-wrapper">
      <h2>Restaurants</h2>
      <table className="courier-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Username</th>
            <th>Email</th>
            <th>Name</th>
            <th>Description</th>
            <th>Address</th>
            <th>Cuisine</th>
            <th>Hours</th>
            <th>Approved</th>
           
            <th>Rating</th>
            <th>Banned</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {restaurants.filter(r => r.approved).map(r => (
            <tr key={r.id}>
              <td>{r.id}</td>
              <td>{r.username}</td>
              <td>{r.email}</td>
              <td>{r.name}</td>
              <td>{r.description}</td>
              <td>{r.address}</td>
              <td>{r.cuisineType}</td>
              <td>{r.businessHours}</td>
              <td>{r.approved ? 'Yes' : 'No'}</td>
              
              <td>{r.rating?.toFixed(1) ?? 'N/A'}</td>
              <td>{r.banned ? 'Yes' : 'No'}</td>
              <td>
                <button
                  className={r.banned ? 'unban-btn' : 'ban-btn'}
                  onClick={() => toggleBanStatus(r.id, r.banned)}
                >
                  {r.banned ? 'Unban' : 'Ban'}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminRestaurants;