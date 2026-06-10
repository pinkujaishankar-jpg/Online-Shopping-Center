// src/pages/HomePage.js
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { getFeatured, getCategories } from '../services/api';

const CATEGORY_IMAGES = {
    'Electronics':    'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&h=200&fit=crop',
    'Clothing':       'https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&h=200&fit=crop',
    'Books':          'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=400&h=200&fit=crop',
    'Home & Kitchen': 'https://images.unsplash.com/photo-1556909114-f6e7ad7d4046?w=400&h=200&fit=crop',
};

const HomePage = () => {
    const [featured, setFeatured]     = useState([]);
    const [categories, setCategories] = useState([]);

    useEffect(() => {
        getFeatured().then(r => setFeatured(r.data)).catch(() => setFeatured([]));
        getCategories().then(r => setCategories(r.data)).catch(() => setCategories([]));
    }, []);

    return (
        <div>
            <div className="hero-banner py-5 text-center">
                <div className="container">
                    <h1 className="display-5 fw-bold">Welcome to ShopEase 🛒</h1>
                    <p className="lead">Find the best products at the best prices</p>
                    <Link to="/products" className="btn btn-brand btn-lg fw-bold px-5">
                        Shop Now →
                    </Link>
                </div>
            </div>

            <div className="container py-5">
                <h4 className="fw-bold mb-3">Shop by Category</h4>
                <div className="row g-3">
                    {categories.map(cat => (
                        <div className="col-6 col-md-3" key={cat.id}>
                            <Link to={`/products?category=${cat.id}`}
                                  className="card border-0 shadow-sm text-decoration-none text-dark h-100 category-card">
                                <img
                                    src={CATEGORY_IMAGES[cat.name] || cat.imageUrl || 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=400&h=200&fit=crop'}
                                    alt={cat.name}
                                />
                                <p className="mb-0 fw-bold p-3 text-center">{cat.name}</p>
                            </Link>
                        </div>
                    ))}
                </div>
            </div>

            <div className="py-5" style={{ backgroundColor: '#eef2ff' }}>
                <div className="container">
                    <div className="d-flex justify-content-between align-items-center mb-3">
                        <h4 className="fw-bold mb-0">Top Rated Products</h4>
                        <Link to="/products" className="btn btn-outline-brand btn-sm">View All</Link>
                    </div>
                    <div className="row row-cols-2 row-cols-md-4 g-3">
                        {featured.map(p => (
                            <div className="col" key={p.id}>
                                <ProductCard product={p} />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HomePage;
