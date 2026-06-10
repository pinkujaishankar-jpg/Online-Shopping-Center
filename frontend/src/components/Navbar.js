// src/components/Navbar.js
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Navbar = () => {
    const { user, logoutUser, isAdmin, isLoggedIn } = useAuth();
    const { cartCount } = useCart();
    const [searchQuery, setSearchQuery] = useState('');
    const navigate = useNavigate();

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) navigate(`/products?search=${searchQuery}`);
    };

    const handleLogout = () => {
        logoutUser();
        navigate('/');
    };

    return (
        <nav className="navbar navbar-expand-lg navbar-dark navbar-brand-custom sticky-top">
            <div className="container">
                <Link className="navbar-brand fw-bold fs-4" to="/">
                    🛒 ShopEase
                </Link>

                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navMenu">
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navMenu">
                    <form className="d-flex mx-auto" style={{ width: '40%' }} onSubmit={handleSearch}>
                        <input
                            className="form-control me-2"
                            type="search"
                            placeholder="Search products..."
                            value={searchQuery}
                            onChange={e => setSearchQuery(e.target.value)}
                        />
                        <button className="btn btn-brand" type="submit">Search</button>
                    </form>

                    <ul className="navbar-nav ms-auto align-items-center gap-2">
                        <li className="nav-item">
                            <Link className="nav-link" to="/products">Products</Link>
                        </li>

                        {isLoggedIn() ? (
                            <>
                                <li className="nav-item">
                                    <Link className="nav-link position-relative" to="/cart">
                                        🛒
                                        {cartCount > 0 && (
                                            <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                                                {cartCount}
                                            </span>
                                        )}
                                    </Link>
                                </li>

                                <li className="nav-item">
                                    <Link className="nav-link" to="/orders">Orders</Link>
                                </li>

                                {isAdmin() && (
                                    <li className="nav-item">
                                        <Link className="nav-link text-brand" to="/admin">Admin</Link>
                                    </li>
                                )}

                                <li className="nav-item dropdown">
                                    <a className="nav-link dropdown-toggle" href="#" data-bs-toggle="dropdown">
                                        👤 {user?.name?.split(' ')[0]}
                                    </a>
                                    <ul className="dropdown-menu dropdown-menu-end">
                                        <li><Link className="dropdown-item" to="/profile">My Profile</Link></li>
                                        <li><hr className="dropdown-divider" /></li>
                                        <li>
                                            <button className="dropdown-item text-danger" onClick={handleLogout}>
                                                Logout
                                            </button>
                                        </li>
                                    </ul>
                                </li>
                            </>
                        ) : (
                            <>
                                <li className="nav-item">
                                    <Link className="nav-link" to="/login">Login</Link>
                                </li>
                                <li className="nav-item">
                                    <Link className="btn btn-brand btn-sm" to="/register">Register</Link>
                                </li>
                            </>
                        )}
                    </ul>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
