// src/pages/CartPage.js
import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const CartPage = () => {
    const { cart, update, remove, clear, getTotal, fetchCart } = useCart();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const items = cart?.items || [];

    useEffect(() => {
        fetchCart().finally(() => setLoading(false));
    }, [fetchCart]);

    if (loading) return (
        <div className="container py-5 text-center">
            <div className="spinner-border text-brand" />
        </div>
    );

    if (items.length === 0) return (
        <div className="container py-5 text-center">
            <h4>Your cart is empty</h4>
            <Link to="/products" className="btn btn-brand mt-3">Shop Now</Link>
        </div>
    );

    return (
        <div className="container py-4">
            <h3 className="fw-bold mb-4">Shopping Cart ({items.length} items)</h3>
            <div className="row g-4">
                {/* Cart Items */}
                <div className="col-md-8">
                    {items.map(item => (
                        <div key={item.id} className="card border-0 shadow-sm mb-3 p-3">
                            <div className="row align-items-center">
                                <div className="col-3">
                                    <img
                                        src={item.product.imageUrl || 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=100&h=100&fit=crop'}
                                        className="img-fluid rounded"
                                        alt={item.product.name}
                                        style={{ height: 80, objectFit: 'cover' }}
                                    />
                                </div>
                                <div className="col-5">
                                    <Link to={`/products/${item.product.id}`}
                                          className="fw-bold text-dark text-decoration-none">
                                        {item.product.name}
                                    </Link>
                                    <p className="price-text mb-0">₹{item.product.price?.toLocaleString()}</p>
                                </div>
                                <div className="col-3">
                                    <div className="input-group input-group-sm">
                                        <button className="btn btn-outline-secondary"
                                                onClick={() => update(item.product.id, item.quantity - 1)}>-</button>
                                        <span className="form-control text-center">{item.quantity}</span>
                                        <button className="btn btn-outline-secondary"
                                                onClick={() => update(item.product.id, item.quantity + 1)}>+</button>
                                    </div>
                                </div>
                                <div className="col-1 text-end">
                                    <button className="btn btn-sm btn-outline-danger"
                                            onClick={() => remove(item.product.id)}>✕</button>
                                </div>
                            </div>
                        </div>
                    ))}
                    <button className="btn btn-outline-danger btn-sm" onClick={clear}>Clear Cart</button>
                </div>

                {/* Order Summary */}
                <div className="col-md-4">
                    <div className="card border-0 shadow-sm p-3">
                        <h5 className="fw-bold">Order Summary</h5>
                        <hr />
                        {items.map(i => (
                            <div key={i.id} className="d-flex justify-content-between small mb-1">
                                <span>{i.product.name} × {i.quantity}</span>
                                <span>₹{(Number(i.product.price) * i.quantity).toLocaleString()}</span>
                            </div>
                        ))}
                        <hr />
                        <div className="d-flex justify-content-between fw-bold">
                            <span>Total</span>
                            <span className="text-success">₹{getTotal().toLocaleString()}</span>
                        </div>
                        <button className="btn btn-brand w-100 mt-3 fw-bold"
                                onClick={() => navigate('/checkout')}>
                            Proceed to Checkout
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CartPage;
