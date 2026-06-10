// src/pages/LoginPage.js
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { login } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';

const LoginPage = () => {
    const [form, setForm] = useState({ email: '', password: '' });
    const [loading, setLoading] = useState(false);
    const { loginUser } = useAuth();
    const navigate = useNavigate();

    const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async e => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await login(form);
            loginUser(res.data);
            toast.success(`Welcome back, ${res.data.name}!`);
            navigate('/');
        } catch (err) {
            toast.error(err.response?.data || 'Login failed');
        } finally { setLoading(false); }
    };

    return (
        <div className="container py-5" style={{ maxWidth: 450 }}>
            <div className="card shadow-sm border-0 p-4">
                <h3 className="text-center mb-4 fw-bold">Login to ShopEase</h3>
                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label className="form-label">Email</label>
                        <input type="email" name="email" className="form-control"
                               value={form.email} onChange={handleChange} required />
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Password</label>
                        <input type="password" name="password" className="form-control"
                               value={form.password} onChange={handleChange} required />
                    </div>
                    <button type="submit" className="btn btn-brand w-100 fw-bold" disabled={loading}>
                        {loading ? 'Logging in...' : 'Login'}
                    </button>
                </form>
                <p className="text-center mt-3 mb-0">
                    Don't have an account? <Link to="/register" className="text-brand">Register</Link>
                </p>
            </div>
        </div>
    );
};

export default LoginPage;
