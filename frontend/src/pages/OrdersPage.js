// src/pages/OrdersPage.js
import React, { useState, useEffect } from 'react';
import { getMyOrders } from '../services/api';

const STATUS_COLORS = {
    PENDING: 'warning', CONFIRMED: 'info', SHIPPED: 'primary',
    DELIVERED: 'success', CANCELLED: 'danger'
};

const OrdersPage = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getMyOrders().then(r => {
            setOrders(r.data.content || r.data);
            setLoading(false);
        });
    }, []);

    if (loading) return <div className="text-center py-5"><div className="spinner-border text-brand"></div></div>;

    return (
        <div className="container py-4">
            <h3 className="fw-bold mb-4">My Orders</h3>
            {orders.length === 0 ? (
                <div className="text-center py-5 text-muted">No orders yet</div>
            ) : orders.map(order => (
                <div key={order.id} className="card border-0 shadow-sm mb-3">
                    <div className="card-header bg-white d-flex justify-content-between align-items-center">
                        <div>
                            <strong>Order #{order.id}</strong>
                            <span className="text-muted small ms-2">
                                {new Date(order.createdAt).toLocaleDateString()}
                            </span>
                        </div>
                        <span className={`badge bg-${STATUS_COLORS[order.status] || 'secondary'}`}>
                            {order.status}
                        </span>
                    </div>
                    <div className="card-body">
                        {order.items?.map(item => (
                            <div key={item.id} className="d-flex justify-content-between small mb-1">
                                <span>{item.product?.name} × {item.quantity}</span>
                                <span>₹{(item.price * item.quantity).toLocaleString()}</span>
                            </div>
                        ))}
                        <hr className="my-2" />
                        <div className="d-flex justify-content-between fw-bold">
                            <span>Total</span>
                            <span className="text-success">₹{order.totalAmount?.toLocaleString()}</span>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default OrdersPage;
