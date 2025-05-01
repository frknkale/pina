import React, { useEffect, useState } from 'react';
import API from '../api_access/api';
import './AdminCouriers.css';

const AdminCouriers = () => {
  const [couriers, setCouriers] = useState([]);

  useEffect(() => {
    API.get('/admin/couriers')
      .then(res => setCouriers(res.data))
      .catch(err => console.error('API error:', err));
  }, []);

  const toggleBanStatus = async (id, banned) => {
    try {
      const endpoint = banned ? `/admin/unban/${id}` : `/admin/ban/${id}`;
      await API.put(endpoint);
      const res = await API.get('/admin/couriers');
      setCouriers(res.data);
    } catch (err) {
      console.error('Ban toggle error:', err);
    }
  };

  return (
    <div className="courier-table-wrapper">
      <h2>Couriers</h2>
      <table className="courier-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Username</th>
            <th>Email</th>
            <th>Name</th>
            <th>Address</th>
            <th>Vehicle</th>
            <th>Available</th>
            <th>Approved</th>
            <th>Banned</th>
            <th>Rating</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {couriers.filter(c => c.approved).map(c => (
            <tr key={c.id}>
              <td>{c.id}</td>
              <td>{c.username}</td>
              <td>{c.email}</td>
              <td>{c.firstName} {c.lastName}</td>
              <td>{c.address}</td>
              <td>{c.vehicleInfo}</td>
              <td>{c.available ? 'Yes' : 'No'}</td>
              <td>{c.approved ? 'Yes' : 'No'}</td>
              <td>{c.banned ? 'Yes' : 'No'}</td>
              <td>{c.rating?.toFixed(1) ?? 'N/A'}</td>
              <td>
                <button
                  className={c.banned ? 'unban-btn' : 'ban-btn'}
                  onClick={() => toggleBanStatus(c.id, c.banned)}
                >
                  {c.banned ? 'Unban' : 'Ban'}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminCouriers;