import React, { useState, useEffect } from 'react';
import api from '../services/api';
import Spinner from '../components/Spinner';
import './OrdersPage.css';

const OrdersPage = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const response = await api.get('/api/v1/orders');
                setOrders(response.data);
            } catch (err) {
                setError('Failed to fetch orders.');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchOrders();
    }, []);

    if (loading) {
        return <div className="spinner-container"><Spinner /></div>;
    }

    if (error) {
        return <p className="error-message">{error}</p>;
    }

    return (
        <div className="orders-page">
            <h1>My Orders</h1>
            {orders.length === 0 ? (
                <p className="no-orders">You have no past orders.</p>
            ) : (
                orders.map(order => (
                    <div key={order.id} className="order-card">
                        <div className="order-header">
                            <div>Order ID: <span>{order.id}</span></div>
                            <div>Date: <span>{new Date(order.orderDate).toLocaleDateString()}</span></div>
                            <div>Total: <span>${order.totalAmount.toFixed(2)}</span></div>
                            <div>Status: <span className={`order-status status-${order.status}`}>{order.status}</span></div>
                        </div>
                        <div className="order-items">
                            {order.items.map(item => (
                                <div key={item.productId} className="order-item">
                                    <div className="order-item-details">
                                        <span>{item.name}</span> (x{item.quantity})
                                    </div>
                                    <div className="order-item-price">
                                        ${(item.priceAtPurchase * item.quantity).toFixed(2)}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))
            )}
        </div>
    );
};

export default OrdersPage;