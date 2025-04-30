import React, { useEffect, useState } from 'react';
import API from '../api_access/api';
import './AdminCouriers.css'; 
const AdminCustomers = () => {
  const [customers, setCustomers] = useState([]);

  useEffect(() => {
    API.get('/admin/customers')
      .then(res => setCustomers(res.data))
      .catch(err => console.error('API error:', err));
  }, []);

  const toggleBanStatus = async (id, banned) => {
    try {
      const endpoint = banned ? `/admin/unban/${id}` : `/admin/ban/${id}`;
      await API.put(endpoint);
      const res = await API.get('/admin/customers');
      setCustomers(res.data);
    } catch (err) {
      console.error('Ban toggle error:', err);
    }
  };

  return (
    <div className="courier-table-wrapper">
      <h2>Customers</h2>
      <table className="courier-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Username</th>
            <th>Email</th>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Address</th>
            <th>Banned</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {customers.map(c => (
            <tr key={c.id}>
              <td>{c.id}</td>
              <td>{c.username}</td>
              <td>{c.email}</td>
              <td>{c.firstName}</td>
              <td>{c.lastName}</td>
              <td>{c.address}</td>
              <td>{c.banned ? 'Yes' : 'No'}</td>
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

export default AdminCustomers;