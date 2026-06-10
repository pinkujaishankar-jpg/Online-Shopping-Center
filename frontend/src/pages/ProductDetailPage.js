// src/pages/ProductDetailPage.js
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getProductById, getReviews, addReview } from '../services/api';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';

const PLACEHOLDER = 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=500&h=400&fit=crop';

const handleImgError = (e) => {
    if (e.target.src !== PLACEHOLDER) e.target.src = PLACEHOLDER;
};

const ProductDetailPage = () => {
    const { id } = useParams();
    const [product, setProduct]   = useState(null);
    const [reviews, setReviews]   = useState([]);
    const [qty, setQty]           = useState(1);
    const [rating, setRating]     = useState(5);
    const [comment, setComment]   = useState('');
    const { add }                 = useCart();
    const { isLoggedIn }          = useAuth();

    useEffect(() => {
        getProductById(id).then(r => setProduct(r.data));
        getReviews(id).then(r => setReviews(r.data));
    }, [id]);

    const handleAddToCart = async () => {
        if (!isLoggedIn()) { toast.warn('Please login first'); return; }
        try {
            await add(product.id, qty);
            toast.success('Added to cart!');
        } catch (err) {
            if (err?.message === 'LOGIN_REQUIRED' || err?.response?.status === 401) {
                toast.warn('Please login first');
            } else {
                toast.error(err?.response?.data || 'Failed to add to cart');
            }
        }
    };

    const handleReviewSubmit = async e => {
        e.preventDefault();
        try {
            const res = await addReview(id, rating, comment);
            setReviews(prev => [res.data, ...prev]);
            setComment('');
            toast.success('Review submitted!');
        } catch (err) { toast.error(err.response?.data || 'Review failed'); }
    };

    if (!product) return (
        <div className="text-center py-5">
            <div className="spinner-border text-brand"></div>
        </div>
    );

    return (
        <div className="container py-4">
            <div className="row g-4">
                <div className="col-md-5">
                    <img
                        src={product.imageUrl || PLACEHOLDER}
                        className="img-fluid rounded shadow-sm"
                        alt={product.name}
                        style={{ width: '100%', maxHeight: 420, objectFit: 'cover' }}
                        onError={handleImgError}
                    />
                </div>

                <div className="col-md-7">
                    <span className="badge badge-category mb-2">{product.category?.name}</span>
                    <h2 className="fw-bold">{product.name}</h2>
                    <p className="text-muted">{product.brand}</p>

                    <div className="mb-2">
                        {[...Array(5)].map((_, i) => (
                            <span key={i} className={i < Math.round(product.rating) ? 'star-filled' : 'star-empty'} style={{ fontSize: '20px' }}>★</span>
                        ))}
                        <span className="text-muted ms-2">{product.rating} ({product.reviewCount} reviews)</span>
                    </div>

                    <h3 className="price-text fw-bold">₹{product.price?.toLocaleString()}</h3>
                    <p className="text-muted">{product.description}</p>

                    <p className={`fw-bold ${product.stock > 0 ? 'text-success' : 'text-danger'}`}>
                        {product.stock > 0 ? `In Stock (${product.stock} left)` : 'Out of Stock'}
                    </p>

                    {product.stock > 0 && (
                        <div className="d-flex align-items-center gap-3 mt-3">
                            <div className="input-group" style={{ width: 120 }}>
                                <button className="btn btn-outline-secondary" onClick={() => setQty(q => Math.max(1, q - 1))}>-</button>
                                <span className="form-control text-center">{qty}</span>
                                <button className="btn btn-outline-secondary" onClick={() => setQty(q => Math.min(product.stock, q + 1))}>+</button>
                            </div>
                            <button className="btn btn-brand px-4 fw-bold" onClick={handleAddToCart}>
                                Add to Cart
                            </button>
                        </div>
                    )}
                </div>
            </div>

            <hr className="my-4" />
            <h4 className="fw-bold mb-3">Customer Reviews</h4>

            {isLoggedIn() && (
                <div className="card border-0 shadow-sm p-3 mb-4">
                    <h6>Write a Review</h6>
                    <form onSubmit={handleReviewSubmit}>
                        <div className="mb-2">
                            {[1,2,3,4,5].map(s => (
                                <span key={s} onClick={() => setRating(s)}
                                      className={s <= rating ? 'star-filled' : 'star-empty'}
                                      style={{ cursor:'pointer', fontSize:'24px' }}>
                                    ★
                                </span>
                            ))}
                        </div>
                        <textarea className="form-control mb-2" rows={3} placeholder="Share your experience..."
                                  value={comment} onChange={e => setComment(e.target.value)} />
                        <button type="submit" className="btn btn-brand btn-sm">Submit Review</button>
                    </form>
                </div>
            )}

            {reviews.length === 0 ? (
                <p className="text-muted">No reviews yet. Be the first!</p>
            ) : reviews.map(r => (
                <div key={r.id} className="card border-0 shadow-sm mb-2 p-3">
                    <div className="d-flex justify-content-between">
                        <strong>{r.user?.name}</strong>
                        <span className="text-muted small">{new Date(r.createdAt).toLocaleDateString()}</span>
                    </div>
                    <div>{[...Array(5)].map((_, i) => (
                        <span key={i} className={i < r.rating ? 'star-filled' : 'star-empty'}>★</span>
                    ))}</div>
                    <p className="mb-0 mt-1 text-muted">{r.comment}</p>
                </div>
            ))}
        </div>
    );
};

export default ProductDetailPage;
