// src/pages/AdminPage.js
import React, { useState, useEffect } from 'react';
import { adminGetAllOrders, adminUpdateOrderStatus, adminCreateProduct, getCategories } from '../services/api';
import { toast } from 'react-toastify';

const AdminPage = () => {
    const [tab, setTab]       = useState('orders');
    const [orders, setOrders] = useState([]);
    const [categories, setCategories] = useState([]);
    const [form, setForm] = useState({
        name:'', description:'', price:'', stock:'', brand:'', imageUrl:'', categoryId:''
    });

    useEffect(() => {
        adminGetAllOrders().then(r => setOrders(r.data.content || r.data));
        getCategories().then(r => setCategories(r.data));
    }, []);

    const handleStatusChange = async (orderId, status) => {
        await adminUpdateOrderStatus(orderId, status);
        setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status } : o));
        toast.success('Status updated');
    };

    const handleCreateProduct = async e => {
        e.preventDefault();
        try {
            await adminCreateProduct({
                ...form,
                price: parseFloat(form.price),
                stock: parseInt(form.stock),
                category: { id: parseInt(form.categoryId) }
            });
            toast.success('Product created!');
            setForm({ name:'', description:'', price:'', stock:'', brand:'', imageUrl:'', categoryId:'' });
        } catch { toast.error('Failed to create product'); }
    };

    return (
        <div className="container py-4">
            <h3 className="fw-bold mb-4">Admin Panel</h3>

            <ul className="nav nav-tabs mb-4">
                <li className="nav-item">
                    <button className={`nav-link ${tab==='orders'?'active':''}`} onClick={() => setTab('orders')}>Orders</button>
                </li>
                <li className="nav-item">
                    <button className={`nav-link ${tab==='products'?'active':''}`} onClick={() => setTab('products')}>Add Product</button>
                </li>
            </ul>

            {tab === 'orders' && (
                <div>
                    <h5 className="fw-bold mb-3">All Orders ({orders.length})</h5>
                    <div className="table-responsive">
                        <table className="table table-hover">
                            <thead className="bg-brand-dark text-white">
                                <tr>
                                    <th>#</th><th>Customer</th><th>Total</th><th>Payment</th><th>Status</th><th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {orders.map(order => (
                                    <tr key={order.id}>
                                        <td>{order.id}</td>
                                        <td>{order.user?.name}</td>
                                        <td>₹{order.totalAmount?.toLocaleString()}</td>
                                        <td>{order.paymentMethod}</td>
                                        <td>
                                            <span className="badge" style={{ backgroundColor: 'var(--brand-primary)' }}>{order.status}</span>
                                        </td>
                                        <td>
                                            <select className="form-select form-select-sm" style={{ width: 140 }}
                                                    value={order.status}
                                                    onChange={e => handleStatusChange(order.id, e.target.value)}>
                                                {['PENDING','CONFIRMED','SHIPPED','DELIVERED','CANCELLED'].map(s => (
                                                    <option key={s} value={s}>{s}</option>
                                                ))}
                                            </select>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {tab === 'products' && (
                <div style={{ maxWidth: 600 }}>
                    <h5 className="fw-bold mb-3">Add New Product</h5>
                    <form onSubmit={handleCreateProduct}>
                        {[['name','Product Name'],['brand','Brand'],['price','Price'],['stock','Stock'],['imageUrl','Image URL']].map(([field, label]) => (
                            <div className="mb-3" key={field}>
                                <label className="form-label">{label}</label>
                                <input type={['price','stock'].includes(field) ? 'number' : 'text'}
                                       className="form-control" value={form[field]}
                                       onChange={e => setForm({ ...form, [field]: e.target.value })} required={field !== 'imageUrl'} />
                            </div>
                        ))}
                        <div className="mb-3">
                            <label className="form-label">Category</label>
                            <select className="form-select" value={form.categoryId}
                                    onChange={e => setForm({ ...form, categoryId: e.target.value })} required>
                                <option value="">Select Category</option>
                                {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                            </select>
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Description</label>
                            <textarea className="form-control" rows={3} value={form.description}
                                      onChange={e => setForm({ ...form, description: e.target.value })} />
                        </div>
                        <button type="submit" className="btn btn-brand fw-bold">Create Product</button>
                    </form>
                </div>
            )}
        </div>
    );
};

export default AdminPage;
