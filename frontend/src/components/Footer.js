// src/components/Footer.js
import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => (
    <footer className="bg-brand-dark text-white py-4 mt-5">
        <div className="container">
            <div className="row">
                <div className="col-md-4 mb-3">
                    <h5 className="fw-bold">🛒 ShopEase</h5>
                    <p className="small" style={{ color: 'rgba(255,255,255,0.75)' }}>Your one-stop online shopping destination.</p>
                </div>
                <div className="col-md-4 mb-3">
                    <h6 className="fw-bold">Quick Links</h6>
                    <ul className="list-unstyled small">
                        <li><Link to="/"         className="text-decoration-none" style={{ color: 'rgba(255,255,255,0.75)' }}>Home</Link></li>
                        <li><Link to="/products" className="text-decoration-none" style={{ color: 'rgba(255,255,255,0.75)' }}>Products</Link></li>
                        <li><Link to="/cart"     className="text-decoration-none" style={{ color: 'rgba(255,255,255,0.75)' }}>Cart</Link></li>
                        <li><Link to="/orders"   className="text-decoration-none" style={{ color: 'rgba(255,255,255,0.75)' }}>Orders</Link></li>
                    </ul>
                </div>
                <div className="col-md-4 mb-3">
                    <h6 className="fw-bold">Contact</h6>
                    <p className="small mb-1" style={{ color: 'rgba(255,255,255,0.75)' }}>📧 support@shopease.com</p>
                    <p className="small mb-1" style={{ color: 'rgba(255,255,255,0.75)' }}>📞 +91 98765 43210</p>
                    <p className="small" style={{ color: 'rgba(255,255,255,0.75)' }}>📍 Chennai, Tamil Nadu</p>
                </div>
            </div>
            <hr style={{ borderColor: 'rgba(255,255,255,0.2)' }} />
            <p className="text-center small mb-0" style={{ color: 'rgba(255,255,255,0.65)' }}>
                © {new Date().getFullYear()} ShopEase. Built with React.js + Spring Boot + SQL Server
            </p>
        </div>
    </footer>
);

export default Footer;
