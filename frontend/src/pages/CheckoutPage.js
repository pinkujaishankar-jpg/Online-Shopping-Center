// src/pages/CheckoutPage.js
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { placeOrder } from '../services/api';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import API from '../services/api';
import { toast } from 'react-toastify';

const CheckoutPage = () => {
    const [addresses, setAddresses]         = useState([]);
    const [selectedAddress, setSelectedAddress] = useState(null);
    const [paymentMethod, setPaymentMethod] = useState('COD');
    const [loading, setLoading]             = useState(false);
    const [newAddr, setNewAddr]             = useState({ street:'', city:'', state:'', pincode:'' });
    const [showAddrForm, setShowAddrForm]   = useState(false);
    const { cart, getTotal, fetchCart }     = useCart();
    const { user }                          = useAuth();
    const navigate                          = useNavigate();

    useEffect(() => {
        API.get('/addresses').then(r => {
            setAddresses(r.data);
            if (r.data.length > 0) setSelectedAddress(r.data[0].id);
        });
    }, []);

    const handleSaveAddress = async e => {
        e.preventDefault();
        const res = await API.post('/addresses', newAddr);
        setAddresses(prev => [...prev, res.data]);
        setSelectedAddress(res.data.id);
        setShowAddrForm(false);
        toast.success('Address saved!');
    };

    const handlePlaceOrder = async () => {
        if (!selectedAddress) { toast.warn('Please select a delivery address'); return; }
        setLoading(true);
        try {
            const res = await placeOrder(selectedAddress, paymentMethod);
            await fetchCart();
            toast.success('Order placed successfully!');
            navigate('/orders');
        } catch (err) {
            toast.error(err.response?.data || 'Order failed');
        } finally { setLoading(false); }
    };

    const items = cart?.items || [];

    return (
        <div className="container py-4">
            <h3 className="fw-bold mb-4">Checkout</h3>
            <div className="row g-4">

                {/* Left: Address + Payment */}
                <div className="col-md-7">

                    {/* Delivery Address */}
                    <div className="card border-0 shadow-sm p-3 mb-3">
                        <div className="d-flex justify-content-between align-items-center mb-3">
                            <h5 className="fw-bold mb-0">Delivery Address</h5>
                            <button className="btn btn-sm btn-outline-brand"
                                    onClick={() => setShowAddrForm(!showAddrForm)}>
                                + Add New
                            </button>
                        </div>

                        {showAddrForm && (
                            <form onSubmit={handleSaveAddress} className="mb-3 p-3 bg-light rounded">
                                <div className="row g-2">
                                    {[['street','Street/Area'],['city','City'],['state','State'],['pincode','Pincode']].map(([field, label]) => (
                                        <div className={`col-${field === 'street' ? '12' : '6'}`} key={field}>
                                            <input className="form-control form-control-sm" placeholder={label}
                                                   value={newAddr[field]}
                                                   onChange={e => setNewAddr({ ...newAddr, [field]: e.target.value })}
                                                   required />
                                        </div>
                                    ))}
                                </div>
                                <div className="mt-2 d-flex gap-2">
                                    <button type="submit" className="btn btn-brand btn-sm">Save</button>
                                    <button type="button" className="btn btn-secondary btn-sm"
                                            onClick={() => setShowAddrForm(false)}>Cancel</button>
                                </div>
                            </form>
                        )}

                        {addresses.length === 0 && !showAddrForm && (
                            <p className="text-muted small">No saved addresses. Add one above.</p>
                        )}

                        {addresses.map(addr => (
                            <div key={addr.id}
                                 className={`p-2 rounded mb-2 border ${selectedAddress === addr.id ? 'border-brand bg-brand-selected' : ''}`}
                                 style={{ cursor: 'pointer' }}
                                 onClick={() => setSelectedAddress(addr.id)}>
                                <div className="d-flex align-items-center gap-2">
                                    <input type="radio" readOnly checked={selectedAddress === addr.id} />
                                    <div>
                                        <strong>{addr.street}</strong>
                                        <p className="mb-0 small text-muted">{addr.city}, {addr.state} – {addr.pincode}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Payment Method */}
                    <div className="card border-0 shadow-sm p-3">
                        <h5 className="fw-bold mb-3">Payment Method</h5>
                        {[['COD','Cash on Delivery'],['ONLINE','Online Payment (Demo)']].map(([val, label]) => (
                            <div className="form-check mb-2" key={val}>
                                <input className="form-check-input" type="radio" name="payment"
                                       id={val} value={val}
                                       checked={paymentMethod === val}
                                       onChange={() => setPaymentMethod(val)} />
                                <label className="form-check-label" htmlFor={val}>{label}</label>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right: Order Summary */}
                <div className="col-md-5">
                    <div className="card border-0 shadow-sm p-3">
                        <h5 className="fw-bold mb-3">Order Summary</h5>
                        {items.map(i => (
                            <div key={i.id} className="d-flex justify-content-between small mb-2">
                                <span>{i.product.name} × {i.quantity}</span>
                                <span>₹{(i.product.price * i.quantity).toLocaleString()}</span>
                            </div>
                        ))}
                        <hr />
                        <div className="d-flex justify-content-between">
                            <span>Subtotal</span>
                            <span>₹{getTotal().toLocaleString()}</span>
                        </div>
                        <div className="d-flex justify-content-between text-success small">
                            <span>Delivery</span>
                            <span>FREE</span>
                        </div>
                        <hr />
                        <div className="d-flex justify-content-between fw-bold fs-5">
                            <span>Total</span>
                            <span className="text-success">₹{getTotal().toLocaleString()}</span>
                        </div>
                        <button className="btn btn-brand w-100 mt-3 fw-bold"
                                onClick={handlePlaceOrder} disabled={loading}>
                            {loading ? 'Placing Order...' : 'Place Order'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CheckoutPage;
