import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './CourierHome.css';

const CourierHome = ({ onLogout }) => {
    const [user, setUser] = useState(null);
    const [deliveries, setDeliveries] = useState([]);
    const [loading, setLoading] = useState(true);
    const [availability, setAvailability] = useState(false);
    const [courierId, setCourierId] = useState(null);

    const navigate = useNavigate();

    useEffect(() => {
        const username = JSON.parse(localStorage.getItem('user'))?.username;

        if (!username) {
            navigate('/login');
            return;
        }

        const fetchCourier = async () => {
            try {
                const res = await axios.get(`/api/couriers/username?username=${username}`);
                const courier = res.data;

                if (courier) {
                    setCourierId(courier.id);
                    setAvailability(courier.available);
                    setUser(courier);

                    const deliveryRes = await axios.get(`/api/couriers/${courier.id}/deliveries`);
                    setDeliveries(deliveryRes.data);
                } else {
                    console.error("Courier not found.");
                    setLoading(false);
                }
            } catch (err) {
                console.error('Error fetching courier data:', err);
                setLoading(false);
            }
        };

        fetchCourier();
    }, [navigate]);

    const toggleAvailability = async () => {
        try {
            await axios.put(`/api/couriers/${courierId}/availability?available=${!availability}`);
            setAvailability(!availability);
        } catch (err) {
            console.error('Failed to toggle availability:', err);
        }
    };

    return (
        <div className="courier-home">
            <header className="courier-header">
                <div className="header-left">
                    <h1>Courier Dashboard</h1>
                    <span className="account-type">Courier</span>
                </div>
                <div className="header-right">
                    {user ? (
                        <span className="username">Welcome, {user.username}</span>
                    ) : (
                        <span className="username">Loading...</span>
                    )}
                    <button className="logout-button" onClick={onLogout}>Logout</button>
                </div>
            </header>

            <main className="main-content">
                <div className="content-header">
                    <h2>Your Deliveries</h2>
                    <button className="availability-toggle" onClick={toggleAvailability}>
                        {availability ? 'Go Offline' : 'Go Online'}
                    </button>
                </div>

                {loading ? (
                    <p>Loading...</p>
                ) : deliveries.length === 0 ? (
                    <p>No deliveries assigned.</p>
                ) : (
                    <div className="deliveries-grid">
                        {deliveries.map(order => (
                            <div className="delivery-card" key={order.id}>
                                <h3>Order #{order.id}</h3>
                                <p><strong>Customer:</strong> {order.customer?.username}</p>
                                <p><strong>Restaurant:</strong> {order.restaurant?.name}</p>
                                <p><strong>Status:</strong> {order.orderStatus}</p>
                                <p><strong>Ordered at:</strong> {new Date(order.orderTime).toLocaleString()}</p>
                            </div>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
};

export default CourierHome;
