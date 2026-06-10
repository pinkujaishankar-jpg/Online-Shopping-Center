// src/components/ProductCard.js
import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';

const PLACEHOLDER = 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=400&h=300&fit=crop';

const handleImgError = (e) => {
    if (e.target.src !== PLACEHOLDER) e.target.src = PLACEHOLDER;
};

const ProductCard = ({ product }) => {
    const { add }        = useCart();
    const { isLoggedIn } = useAuth();

    const handleAddToCart = async (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (!isLoggedIn()) { toast.warn('Please login to add items'); return; }
        try {
            await add(product.id);
            toast.success('Added to cart!');
        } catch (err) {
            if (err?.message === 'LOGIN_REQUIRED' || err?.response?.status === 401) {
                toast.warn('Please login to add items');
            } else {
                toast.error(err?.response?.data || 'Failed to add to cart');
            }
        }
    };

    return (
        <div className="card h-100 shadow-sm border-0 product-card">
            <Link to={`/products/${product.id}`} className="text-decoration-none">
                <img
                    src={product.imageUrl || PLACEHOLDER}
                    className="card-img-top"
                    alt={product.name}
                    style={{ height: '200px', objectFit: 'cover' }}
                    onError={handleImgError}
                />
            </Link>
            <div className="card-body d-flex flex-column">
                <span className="badge badge-category mb-1 align-self-start" style={{ fontSize: '11px' }}>
                    {product.category?.name}
                </span>
                <h6 className="card-title mb-1">
                    <Link to={`/products/${product.id}`} className="text-dark text-decoration-none">
                        {product.name}
                    </Link>
                </h6>
                <p className="text-muted small mb-1">{product.brand}</p>

                <div className="mb-2">
                    {[...Array(5)].map((_, i) => (
                        <span key={i} className={i < Math.round(product.rating) ? 'star-filled' : 'star-empty'} style={{ fontSize: '14px' }}>★</span>
                    ))}
                    <span className="text-muted small ms-1">({product.reviewCount})</span>
                </div>

                <div className="mt-auto">
                    <p className="fw-bold price-text fs-5 mb-2">₹{product.price?.toLocaleString()}</p>
                    {product.stock > 0 ? (
                        <button className="btn btn-brand btn-sm w-100" onClick={handleAddToCart}>
                            Add to Cart
                        </button>
                    ) : (
                        <button className="btn btn-secondary btn-sm w-100" disabled>Out of Stock</button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
