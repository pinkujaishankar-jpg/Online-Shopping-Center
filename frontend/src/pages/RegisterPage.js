// src/pages/RegisterPage.js
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { register } from '../services/api';
import { toast } from 'react-toastify';

const RegisterPage = () => {
    const [form, setForm] = useState({ name:'', email:'', password:'', phone:'' });
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async e => {
        e.preventDefault();
        setLoading(true);
        try {
            await register(form);
            toast.success('Registration successful! Please login.');
            navigate('/login');
        } catch (err) {
            toast.error(err.response?.data || 'Registration failed');
        } finally { setLoading(false); }
    };

    return (
        <div className="container py-5" style={{ maxWidth: 480 }}>
            <div className="card shadow-sm border-0 p-4">
                <h3 className="text-center mb-4 fw-bold">Create Account</h3>
                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label className="form-label">Full Name</label>
                        <input type="text" name="name" className="form-control"
                               value={form.name} onChange={handleChange} required />
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Email</label>
                        <input type="email" name="email" className="form-control"
                               value={form.email} onChange={handleChange} required />
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Password</label>
                        <input type="password" name="password" className="form-control"
                               value={form.password} onChange={handleChange} minLength={6} required />
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Phone (optional)</label>
                        <input type="tel" name="phone" className="form-control"
                               value={form.phone} onChange={handleChange} />
                    </div>
                    <button type="submit" className="btn btn-brand w-100 fw-bold" disabled={loading}>
                        {loading ? 'Creating Account...' : 'Register'}
                    </button>
                </form>
                <p className="text-center mt-3 mb-0">
                    Already have an account? <Link to="/login" className="text-brand">Login</Link>
                </p>
            </div>
        </div>
    );
};

export default RegisterPage;
