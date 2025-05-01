import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './CourierHome.css';
import CourierService from "../services/courierService";

const CourierHome = ({ onLogout }) => {
    const [user, setUser] = useState(null);
    const [deliveries, setDeliveries] = useState([]);
    const [loading, setLoading] = useState(true);
    const [availability, setAvailability] = useState(false);
    const [courierId, setCourierId] = useState(null);

    const navigate = useNavigate();

    useEffect(() => {
        const userId = localStorage.getItem('userId');
        const accountType = localStorage.getItem('accountType');

        if (!userId || accountType !== 'courier') {
            navigate('/login');
            return;
        }

        const fetchCourier = async () => {
            try {
                const res = await CourierService.getCourier(userId);
                const courier = res.data;

                if (courier) {
                    setCourierId(courier.id);
                    setAvailability(courier.available);
                    setUser(courier);

                    const deliveryRes = await CourierService.getCourierDeliveries(courier.id);
                    setDeliveries(deliveryRes.data);
                    setLoading(false);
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
            await CourierService.setAvailability(courierId,!availability);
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
                    <button
                        className={`availability-toggle ${availability ? 'offline' : 'online'}`}
                        onClick={toggleAvailability}>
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
                                <p><strong>Customer:</strong> {order.customerName}</p>
                                <p><strong>Restaurant:</strong> {order.restaurantName}</p>
                                <p><strong>Status:</strong> {order.orderStatus}</p>
                                <p><strong>Ordered at:</strong> {new Date(order.orderTime).toLocaleString()}</p>
                                <p><strong>Cart Total:</strong> {order.totalAmount}</p>
                                <p><strong>Delivery Address:</strong> {order.deliveryAddress}</p>
                            </div>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
};

export default CourierHome;
